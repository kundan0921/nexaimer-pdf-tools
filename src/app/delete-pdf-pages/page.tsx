
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FilePlus2,
  FileText,
  Loader2,
  LockKeyhole,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";

export default function DeletePDFPagesPage() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pagesToDelete, setPagesToDelete] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const selectFile = async (selectedFile?: File) => {
    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a valid PDF file.");
      return;
    }

    setError("");
    setSuccess("");
    setFile(null);
    setPageCount(0);
    setPagesToDelete("");

    try {
      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);

      setFile(selectedFile);
      setPageCount(pdf.getPageCount());
    } catch (err) {
      console.error("PDF loading error:", err);
      setError(
        "Unable to read this PDF. It may be damaged or password-protected."
      );
    }
  };

  const parsePages = (input: string): number[] => {
    if (!input.trim()) {
      throw new Error("Please enter the page numbers you want to delete.");
    }

    const selectedPages = new Set<number>();

    for (const part of input.split(",")) {
      const value = part.trim();

      if (!value) {
        throw new Error("Please check your page number format.");
      }

      if (/^\d+$/.test(value)) {
        const page = Number(value);

        if (page < 1 || page > pageCount) {
          throw new Error(
            `Page ${page} does not exist. Your PDF has ${pageCount} pages.`
          );
        }

        selectedPages.add(page - 1);
        continue;
      }

      const match = value.match(/^(\d+)\s*-\s*(\d+)$/);

      if (!match) {
        throw new Error(
          `Invalid page selection "${value}". Example: 2, 4-6, 8.`
        );
      }

      const start = Number(match[1]);
      const end = Number(match[2]);

      if (start < 1 || end > pageCount || start > end) {
        throw new Error(
          `Invalid range "${value}". Enter pages between 1 and ${pageCount}.`
        );
      }

      for (let page = start; page <= end; page++) {
        selectedPages.add(page - 1);
      }
    }

    return Array.from(selectedPages).sort((a, b) => a - b);
  };

  const handleDelete = async () => {
    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    setIsProcessing(true);
    setError("");
    setSuccess("");

    try {
      const pagesToRemove = parsePages(pagesToDelete);

      if (pagesToRemove.length >= pageCount) {
        throw new Error(
          "You cannot delete every page. A PDF must contain at least one page."
        );
      }

      const bytes = await file.arrayBuffer();
      const sourcePdf = await PDFDocument.load(bytes);
      const outputPdf = await PDFDocument.create();

      const pagesToKeep = Array.from(
        { length: pageCount },
        (_, index) => index
      ).filter((index) => !pagesToRemove.includes(index));

      const copiedPages = await outputPdf.copyPages(
        sourcePdf,
        pagesToKeep
      );

      copiedPages.forEach((page) => outputPdf.addPage(page));

      const outputBytes = await outputPdf.save();
      const blob = new Blob([outputBytes as BlobPart], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "nexaimer-pages-removed.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      setSuccess(
        `Successfully removed ${pagesToRemove.length} page(s). Your new PDF contains ${pagesToKeep.length} page(s).`
      );
    } catch (err) {
      console.error("Delete PDF pages error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete PDF pages. Please try another file."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      

      {/* Main */}
      <section className="container-main py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 shadow-sm">
              <Trash2 size={30} />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Delete PDF Pages
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Remove unwanted pages from your PDF document. Select page numbers
              or ranges, then download a new PDF with the remaining pages.
            </p>
          </div>

          {/* Upload */}
          <div
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              selectFile(event.dataTransfer.files[0]);
            }}
            className="mt-10 rounded-3xl border-2 border-dashed border-blue-200 bg-white p-7 text-center shadow-sm sm:p-12"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Upload size={30} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Select your PDF
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Drag and drop a PDF file here or browse your device.
            </p>

            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(event) => {
                selectFile(event.target.files?.[0]);
                event.target.value = "";
              }}
            />

            <button
              onClick={() => inputRef.current?.click()}
              className="gradient-bg mt-7 inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:opacity-95"
            >
              <FilePlus2 size={18} />
              Select PDF File
            </button>
          </div>

          {/* File and page settings */}
          {file && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
                  <FileText size={24} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-800">
                    {file.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {formatSize(file.size)} · {pageCount} pages
                  </p>
                </div>

                <button
                  onClick={() => {
                    setFile(null);
                    setPageCount(0);
                    setPagesToDelete("");
                    setError("");
                    setSuccess("");
                  }}
                  aria-label="Remove PDF"
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-7">
                <label
                  htmlFor="pagesToDelete"
                  className="block text-sm font-bold text-slate-800"
                >
                  Which pages do you want to delete?
                </label>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Enter page numbers separated by commas or use ranges.
                </p>

                <input
                  id="pagesToDelete"
                  type="text"
                  value={pagesToDelete}
                  onChange={(event) => {
                    setPagesToDelete(event.target.value);
                    setError("");
                    setSuccess("");
                  }}
                  placeholder="Example: 2, 4-6, 8"
                  className="mt-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                />

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    Quick selection:
                  </span>

                  {[
                    { label: "First page", value: "1" },
                    { label: "Last page", value: String(pageCount) },
                    { label: "First 2 pages", value: "1-2" },
                  ].map((example) => (
                    <button
                      key={example.label}
                      onClick={() => {
                        setPagesToDelete(example.value);
                        setError("");
                        setSuccess("");
                      }}
                      className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-100"
                    >
                      {example.label}
                    </button>
                  ))}
                </div>

                <div className="mt-6 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-700">
                    Document information
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-500">
                    <p>
                      Total pages:{" "}
                      <span className="font-bold text-slate-800">
                        {pageCount}
                      </span>
                    </p>
                    <p>
                      Pages remaining after deletion:{" "}
                      <span className="font-bold text-slate-800">
                        {pageCount -
                          (pagesToDelete.trim()
                            ? (() => {
                                try {
                                  return parsePages(pagesToDelete).length;
                                } catch {
                                  return 0;
                                }
                              })()
                            : 0)}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleDelete}
                  disabled={isProcessing}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={19} className="animate-spin" />
                      Removing pages...
                    </>
                  ) : (
                    <>
                      <Trash2 size={19} />
                      Delete Pages & Download
                      <Download size={17} />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Messages */}
          {error && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <X size={19} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {success && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
              {success}
            </div>
          )}

          {/* Privacy */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <LockKeyhole size={20} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Your files stay in your browser
              </h3>
              <p className="mt-1 text-xs leading-6 text-slate-500">
                This tool processes PDF files locally in your browser. Your
                selected document is not uploaded to a Nexaimer server.
              </p>
            </div>
          </div>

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

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-7">
        <div className="container-main flex flex-col items-center justify-between gap-3 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Nexaimer PDF Tools.</p>
          <p className="flex items-center gap-1">
            <ShieldCheck size={14} />
            Privacy-conscious PDF processing
          </p>
        </div>
      </footer>
    </main>
  );
}
