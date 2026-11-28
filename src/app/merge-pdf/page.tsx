
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  FilePlus2,
  FileText,
  Files,
  Loader2,
  LockKeyhole,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";

export default function MergePDFPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const addFiles = (selectedFiles: FileList | File[]) => {
    const selected = Array.from(selectedFiles);

    const pdfFiles = selected.filter(
      (file) =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")
    );

    if (pdfFiles.length !== selected.length) {
      setError("Only PDF files are allowed. Non-PDF files were skipped.");
    } else {
      setError("");
    }

    if (pdfFiles.length === 0) return;

    setFiles((previous) => [...previous, ...pdfFiles]);
    setSuccess("");
  };

  const removeFile = (index: number) => {
    setFiles((previous) => previous.filter((_, i) => i !== index));
    setSuccess("");
    setError("");
  };

  const moveFile = (index: number, direction: "up" | "down") => {
    setFiles((previous) => {
      const newFiles = [...previous];
      const target = direction === "up" ? index - 1 : index + 1;

      if (target < 0 || target >= newFiles.length) return previous;

      [newFiles[index], newFiles[target]] = [
        newFiles[target],
        newFiles[index],
      ];

      return newFiles;
    });

    setSuccess("");
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setError("Please select at least two PDF files to merge.");
      return;
    }

    setIsMerging(true);
    setError("");
    setSuccess("");

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const fileBytes = await file.arrayBuffer();
        const pdf = await PDFDocument.load(fileBytes);

        const copiedPages = await mergedPdf.copyPages(
          pdf,
          pdf.getPageIndices()
        );

        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedBytes = await mergedPdf.save();

      const blob = new Blob([mergedBytes as BlobPart], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const downloadLink = document.createElement("a");

      downloadLink.href = url;
      downloadLink.download = "nexaimer-merged.pdf";

      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();

      URL.revokeObjectURL(url);

      setSuccess("Your PDF files have been merged successfully!");
    } catch (err) {
      console.error("PDF merge error:", err);

      setError(
        "Unable to merge these files. Please check that all PDFs are valid and not password-protected."
      );
    } finally {
      setIsMerging(false);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    addFiles(event.dataTransfer.files);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="container-main py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          {/* Page heading */}
          <div className="text-center">
            <div className="gradient-bg mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg shadow-blue-200">
              <Files size={30} />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Merge PDF Files
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Combine multiple PDF documents into one file. Add your PDFs,
              arrange them in the correct order and download your merged
              document.
            </p>
          </div>

          {/* Upload area */}
          <div
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleDrop}
            className="mt-10 rounded-3xl border-2 border-dashed border-blue-200 bg-white p-7 text-center shadow-sm sm:p-12"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Upload size={30} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Select PDF files
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Drag and drop your PDF files here or browse your device.
            </p>

            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              multiple
              className="hidden"
              onChange={(event) => {
                if (event.target.files) {
                  addFiles(event.target.files);
                  event.target.value = "";
                }
              }}
            />

            <button
              onClick={() => inputRef.current?.click()}
              className="gradient-bg mt-7 inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:opacity-95"
            >
              <Plus size={18} />
              Select PDF Files
            </button>

            <p className="mt-4 text-xs text-slate-400">
              PDF files only · Select two or more files
            </p>
          </div>

          {/* Selected files */}
          {files.length > 0 && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Selected Files
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    {files.length} PDF file{files.length !== 1 ? "s" : ""} added
                    · Order matters
                  </p>
                </div>

                <button
                  onClick={() => inputRef.current?.click()}
                  className="flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  <Plus size={16} />
                  Add more
                </button>
              </div>

              <div className="mt-6 space-y-3">
                {files.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 sm:p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
                      <FileText size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {file.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {formatSize(file.size)}
                      </p>
                    </div>

                    <span className="hidden rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600 sm:block">
                      {index + 1}
                    </span>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        onClick={() => moveFile(index, "up")}
                        disabled={index === 0}
                        aria-label="Move file up"
                        className="rounded-lg p-2 text-slate-500 hover:bg-white hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ArrowUp size={17} />
                      </button>

                      <button
                        onClick={() => moveFile(index, "down")}
                        disabled={index === files.length - 1}
                        aria-label="Move file down"
                        className="rounded-lg p-2 text-slate-500 hover:bg-white hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ArrowDown size={17} />
                      </button>

                      <button
                        onClick={() => removeFile(index)}
                        aria-label="Remove file"
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleMerge}
                disabled={isMerging || files.length < 2}
                className="gradient-bg mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isMerging ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Merging PDFs...
                  </>
                ) : (
                  <>
                    <Files size={19} />
                    Merge PDF Files
                  </>
                )}
              </button>

              {files.length < 2 && (
                <p className="mt-3 text-center text-xs text-amber-600">
                  Add at least one more PDF file to start merging.
                </p>
              )}
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <X size={19} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {/* Success message */}
          {success && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
              {success}
            </div>
          )}

          {/* Privacy note */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <LockKeyhole size={20} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Your files stay in your browser
              </h3>

              <p className="mt-1 text-xs leading-6 text-slate-500">
                This merge operation uses browser-side PDF processing. Your
                selected files are not sent to a Nexaimer server by this tool.
              </p>
            </div>
          </div>

          {/* Back to tools */}
          <div className="mt-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <ArrowLeft size={16} />
              Explore more PDF tools
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
