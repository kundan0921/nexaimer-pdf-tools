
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
  Files,
  Loader2,
  LockKeyhole,
  Scissors,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";

export default function SplitPDFPage() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pageRanges, setPageRanges] = useState("");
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
    setPageRanges("");

    try {
      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);

      setFile(selectedFile);
      setPageCount(pdf.getPageCount());
      setPageRanges(`1-${pdf.getPageCount()}`);
    } catch (err) {
      console.error("PDF loading error:", err);
      setError(
        "Unable to read this PDF. It may be damaged or password-protected."
      );
    }
  };

  const parsePageRanges = (input: string, totalPages: number): number[] => {
    if (!input.trim()) {
      throw new Error("Please enter the page numbers you want to extract.");
    }

    const selectedPages = new Set<number>();
    const parts = input.split(",");

    for (const part of parts) {
      const range = part.trim();

      if (!range) {
        throw new Error("Please check your page range format.");
      }

      if (/^\d+$/.test(range)) {
        const page = Number(range);

        if (page < 1 || page > totalPages) {
          throw new Error(
            `Page ${page} does not exist. Your PDF has ${totalPages} pages.`
          );
        }

        selectedPages.add(page - 1);
        continue;
      }

      const match = range.match(/^(\d+)\s*-\s*(\d+)$/);

      if (!match) {
        throw new Error(
          `Invalid range "${range}". Use formats like 1-3, 5, 8-10.`
        );
      }

      const start = Number(match[1]);
      const end = Number(match[2]);

      if (start < 1 || end > totalPages || start > end) {
        throw new Error(
          `Invalid range "${range}". Enter pages between 1 and ${totalPages}.`
        );
      }

      for (let page = start; page <= end; page++) {
        selectedPages.add(page - 1);
      }
    }

    return Array.from(selectedPages).sort((a, b) => a - b);
  };

  const handleSplit = async () => {
    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    setIsProcessing(true);
    setError("");
    setSuccess("");

    try {
      const selectedPages = parsePageRanges(pageRanges, pageCount);
      const sourceBytes = await file.arrayBuffer();
      const sourcePdf = await PDFDocument.load(sourceBytes);
      const newPdf = await PDFDocument.create();

      const copiedPages = await newPdf.copyPages(
        sourcePdf,
        selectedPages
      );

      copiedPages.forEach((page) => newPdf.addPage(page));

      const outputBytes = await newPdf.save();
      const blob = new Blob([outputBytes as BlobPart], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const downloadLink = document.createElement("a");

      downloadLink.href = url;
      downloadLink.download = "nexaimer-split.pdf";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();

      URL.revokeObjectURL(url);

      setSuccess(
        `Successfully extracted ${selectedPages.length} page(s). Your PDF has been downloaded.`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while splitting your PDF."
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
              <Scissors size={30} />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Split PDF Files
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Extract the pages you need from a PDF document. Enter page
              numbers or ranges and download a new PDF containing only those pages.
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

            <p className="mt-4 text-xs text-slate-400">
              Select one PDF file
            </p>
          </div>

          {/* File information and page ranges */}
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
                    setPageRanges("");
                    setSuccess("");
                    setError("");
                  }}
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                  aria-label="Remove PDF"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-7">
                <label
                  htmlFor="pageRanges"
                  className="block text-sm font-bold text-slate-800"
                >
                  Enter pages to extract
                </label>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Use commas to separate pages and hyphens for page ranges.
                </p>

                <input
                  id="pageRanges"
                  type="text"
                  value={pageRanges}
                  onChange={(event) => {
                    setPageRanges(event.target.value);
                    setError("");
                    setSuccess("");
                  }}
                  placeholder="Example: 1-3, 5, 8-10"
                  className="mt-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                />

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    Try:
                  </span>

                  {[
                    { label: "First page", value: "1" },
                    { label: "First 3 pages", value: "1-3" },
                    { label: "Odd selection", value: "1, 3, 5" },
                    { label: "All pages", value: `1-${pageCount}` },
                  ].map((example) => (
                    <button
                      key={example.label}
                      onClick={() => {
                        setPageRanges(example.value);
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
                    PDF page information
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Total pages:{" "}
                    <span className="font-bold text-slate-800">
                      {pageCount}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Page numbering starts from 1.
                  </p>
                </div>

                <button
                  onClick={handleSplit}
                  disabled={isProcessing}
                  className="gradient-bg mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={19} className="animate-spin" />
                      Processing PDF...
                    </>
                  ) : (
                    <>
                      <Scissors size={19} />
                      Split PDF & Download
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
                This tool processes your PDF locally in your browser. Your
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
