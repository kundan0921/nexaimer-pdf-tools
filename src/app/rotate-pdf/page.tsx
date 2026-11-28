
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { PDFDocument, degrees } from "pdf-lib";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FilePlus2,
  FileText,
  Loader2,
  LockKeyhole,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";

export default function RotatePDFPage() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [rotation, setRotation] = useState(90);
  const [pageSelection, setPageSelection] = useState("all");
  const [customPages, setCustomPages] = useState("");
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

  const getSelectedPages = (): number[] => {
    if (pageSelection === "all") {
      return Array.from({ length: pageCount }, (_, index) => index);
    }

    if (!customPages.trim()) {
      throw new Error("Please enter the page numbers you want to rotate.");
    }

    const pages = new Set<number>();

    for (const part of customPages.split(",")) {
      const value = part.trim();

      if (!value) {
        throw new Error("Please check your page number format.");
      }

      if (/^\d+$/.test(value)) {
        const page = Number(value);

        if (page < 1 || page > pageCount) {
          throw new Error(`Page ${page} does not exist in this PDF.`);
        }

        pages.add(page - 1);
        continue;
      }

      const match = value.match(/^(\d+)\s*-\s*(\d+)$/);

      if (!match) {
        throw new Error(
          `Invalid page selection "${value}". Example: 1, 3-5, 8.`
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
        pages.add(page - 1);
      }
    }

    return Array.from(pages);
  };

  const handleRotate = async () => {
    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    setIsProcessing(true);
    setError("");
    setSuccess("");

    try {
      const selectedPages = getSelectedPages();
      const bytes = await file.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);

      selectedPages.forEach((pageIndex) => {
        const page = pdf.getPage(pageIndex);
        const currentRotation = page.getRotation().angle;
        const newRotation = (currentRotation + rotation) % 360;

        page.setRotation(degrees(newRotation));
      });

      const outputBytes = await pdf.save();
      const blob = new Blob([outputBytes as BlobPart], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "nexaimer-rotated.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      setSuccess(
        `Successfully rotated ${selectedPages.length} page(s) by ${rotation}°. Your PDF has been downloaded.`
      );
    } catch (err) {
      console.error("PDF rotation error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to rotate this PDF. Please try another file."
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
            <div className="gradient-bg mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg shadow-blue-200">
              <RotateCw size={30} />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Rotate PDF Pages
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Fix the orientation of your PDF pages. Rotate the entire document
              or select specific pages and download your updated PDF.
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
              Drag and drop your PDF here or browse your device.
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

          {/* File and settings */}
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
                    setSuccess("");
                    setError("");
                  }}
                  aria-label="Remove PDF"
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-7">
                <h2 className="text-sm font-bold text-slate-800">
                  Choose rotation angle
                </h2>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[90, 180, 270].map((angle) => (
                    <button
                      key={angle}
                      onClick={() => {
                        setRotation(angle);
                        setSuccess("");
                      }}
                      className={`flex flex-col items-center gap-3 rounded-xl border p-4 transition ${
                        rotation === angle
                          ? "border-blue-500 bg-blue-50 text-blue-700 ring-2 ring-blue-100"
                          : "border-slate-200 bg-white text-slate-600 hover:border-blue-200"
                      }`}
                    >
                      <div className="flex h-9 w-9 items-center justify-center">
                        {angle === 270 ? (
                          <RotateCcw size={25} />
                        ) : (
                          <RotateCw
                            size={25}
                            style={{
                              transform: `rotate(${angle}deg)`,
                            }}
                          />
                        )}
                      </div>

                      <span className="text-sm font-bold">{angle}°</span>
                    </button>
                  ))}
                </div>

                <h2 className="mt-8 text-sm font-bold text-slate-800">
                  Choose pages to rotate
                </h2>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <button
                    onClick={() => {
                      setPageSelection("all");
                      setSuccess("");
                    }}
                    className={`rounded-xl border p-4 text-left transition ${
                      pageSelection === "all"
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                        : "border-slate-200 hover:border-blue-200"
                    }`}
                  >
                    <p className="text-sm font-bold text-slate-800">
                      All pages
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Rotate all {pageCount} pages
                    </p>
                  </button>

                  <button
                    onClick={() => {
                      setPageSelection("custom");
                      setSuccess("");
                    }}
                    className={`rounded-xl border p-4 text-left transition ${
                      pageSelection === "custom"
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                        : "border-slate-200 hover:border-blue-200"
                    }`}
                  >
                    <p className="text-sm font-bold text-slate-800">
                      Selected pages
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Choose specific page numbers
                    </p>
                  </button>
                </div>

                {pageSelection === "custom" && (
                  <div className="mt-5">
                    <label
                      htmlFor="customPages"
                      className="block text-sm font-bold text-slate-800"
                    >
                      Enter page numbers
                    </label>

                    <input
                      id="customPages"
                      type="text"
                      value={customPages}
                      onChange={(event) => {
                        setCustomPages(event.target.value);
                        setError("");
                        setSuccess("");
                      }}
                      placeholder="Example: 1, 3-5, 8"
                      className="mt-3 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                    />

                    <p className="mt-2 text-xs text-slate-400">
                      Separate page numbers with commas. Use hyphens for ranges.
                      Valid pages: 1 to {pageCount}.
                    </p>
                  </div>
                )}

                <button
                  onClick={handleRotate}
                  disabled={isProcessing}
                  className="gradient-bg mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={19} className="animate-spin" />
                      Rotating PDF...
                    </>
                  ) : (
                    <>
                      <RotateCw size={19} />
                      Rotate PDF & Download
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
                Your PDF is processed locally in your browser. It is not
                uploaded to a Nexaimer server by this tool.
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
