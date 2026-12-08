
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  FileUp,
  Loader2,
  ShieldCheck,
  Sparkles,
  Zap,
  AlertCircle,
} from "lucide-react";

const MAX_FILE_SIZE = 30 * 1024 * 1024;

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function CompressPDFPage() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const [resultSize, setResultSize] = useState<number | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);

  const [savedPercentage, setSavedPercentage] = useState(0);

  function clearResult() {
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
    }

    setResultUrl(null);
    setResultSize(null);
    setSavedPercentage(0);
    setStatus("");
  }

  function handleFile(selectedFile?: File) {
    if (!selectedFile) return;

    setError("");
    clearResult();

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a valid PDF file.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Maximum supported file size is 30 MB.");
      return;
    }

    setFile(selectedFile);
  }

  async function compressPDF() {
    const selectedFile = file;

    if (!selectedFile) {
      setError("Please select a PDF file first.");
      return;
    }

    setLoading(true);
    setError("");
    clearResult();

    try {
      setStatus("Starting PDF optimization...");

      const { compressPdf } = await import("@/lib/pdfCompression");
const result = await compressPdf(selectedFile);

      setStatus("Comparing PDF file sizes...");

      setResultSize(result.compressedSize);
      setSavedPercentage(result.savedPercentage);

      if (result.isSmaller) {
        const outputBytes = new Uint8Array(result.data);

        const safeBuffer = new ArrayBuffer(outputBytes.length);
        new Uint8Array(safeBuffer).set(outputBytes);

        const outputBlob = new Blob([safeBuffer], {
          type: "application/pdf",
        });

        const outputUrl = URL.createObjectURL(outputBlob);

        setResultUrl(outputUrl);
        setStatus("PDF optimized successfully!");
      } else {
        setStatus("Optimization completed. No size reduction achieved.");
      }
    } catch (err) {
      console.error("QPDF optimization error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while optimizing your PDF."
      );

      setStatus("");
    } finally {
      setLoading(false);
    }
  }

  function downloadPDF() {
    if (!resultUrl) return;

    const link = document.createElement("a");

    link.href = resultUrl;
    link.download = "nexaimer-optimized.pdf";

    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function downloadOriginalPDF() {
    const selectedFile = file;

    if (!selectedFile) return;

    const originalUrl = URL.createObjectURL(selectedFile);
    const link = document.createElement("a");

    link.href = originalUrl;
    link.download = selectedFile.name;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(originalUrl);
    }, 1000);
  }

  const isSmaller =
    file !== null &&
    resultSize !== null &&
    resultSize < file.size;

  const reduction =
    file && resultSize !== null
      ? Number(
          (((file.size - resultSize) / file.size) * 100).toFixed(1)
        )
      : 0;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      

      {/* Main */}
      <section className="container-main py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          {/* Title */}
          <div className="mb-9 text-center">
            <div className="gradient-bg mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg shadow-blue-200">
              <Zap size={30} />
            </div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
              <Sparkles size={14} />
              NEXAIMER PDF TOOL
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Compress <span className="gradient-text">PDF</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Optimize your PDF structure and internal streams to
              reduce file size while preserving document content.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-8">
            {/* Upload */}
            <div
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();

                if (!loading) {
                  handleFile(event.dataTransfer.files?.[0]);
                }
              }}
              onClick={() => {
                if (!loading) inputRef.current?.click();
              }}
              className={`rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 py-10 text-center transition sm:py-14 ${
                loading
                  ? "cursor-not-allowed opacity-60"
                  : "cursor-pointer hover:border-blue-400 hover:bg-blue-50"
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                disabled={loading}
                onChange={(event) => {
                  handleFile(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />

              <div className="gradient-bg mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md shadow-blue-200">
                <FileUp size={27} />
              </div>

              <h2 className="mt-5 text-lg font-bold text-slate-900">
                Select your PDF file
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Drag and drop your PDF here or click to browse
              </p>

              <p className="mt-3 text-xs text-slate-400">
                PDF files only · Maximum 30 MB
              </p>
            </div>

            {/* Selected File */}
            {file && (
              <div className="mt-6 rounded-2xl border border-slate-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <FileText size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-slate-800">
                      {file.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {formatSize(file.size)}
                    </p>
                  </div>

                  {!loading && (
                    <button
                      type="button"
                      onClick={() => {
                        setFile(null);
                        setError("");
                        clearResult();
                      }}
                      className="text-sm font-semibold text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Optimization Information */}
            {file && resultSize === null && (
              <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={20}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />

                  <div>
                    <p className="text-sm font-bold text-blue-900">
                      Structural PDF optimization
                    </p>

                    <p className="mt-1 text-xs leading-6 text-blue-800">
                      Optimizes PDF streams and object storage.
                      This mode does not intentionally reduce image
                      quality or convert pages into images.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* Processing Status */}
            {loading && (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <Loader2
                  size={21}
                  className="animate-spin text-blue-600"
                />

                <div>
                  <p className="text-sm font-bold text-blue-900">
                    Optimizing your PDF
                  </p>

                  <p className="mt-1 text-xs text-blue-700">
                    {status}
                  </p>
                </div>
              </div>
            )}

            {/* Compress Button */}
            {file && resultSize === null && (
              <button
                type="button"
                onClick={compressPDF}
                disabled={loading}
                className="gradient-bg mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Optimizing PDF...
                  </>
                ) : (
                  <>
                    <Zap size={19} />
                    Optimize PDF
                  </>
                )}
              </button>
            )}

            {/* Result */}
            {file && resultSize !== null && (
              <div
                className={`mt-8 rounded-2xl border p-5 ${
                  isSmaller
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-amber-200 bg-amber-50"
                }`}
              >
                <div
                  className={`flex items-center gap-2 ${
                    isSmaller
                      ? "text-emerald-700"
                      : "text-amber-800"
                  }`}
                >
                  {isSmaller ? (
                    <CheckCircle2 size={22} />
                  ) : (
                    <AlertCircle size={22} />
                  )}

                  <h3 className="font-bold">
                    {isSmaller
                      ? "PDF optimized successfully!"
                      : "No size reduction achieved"}
                  </h3>
                </div>

                {/* File Size Comparison */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-xs text-slate-500">
                      Original size
                    </p>

                    <p className="mt-1 text-lg font-extrabold text-slate-800">
                      {formatSize(file.size)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-4">
                    <p className="text-xs text-slate-500">
                      Optimized size
                    </p>

                    <p className="mt-1 text-lg font-extrabold text-slate-800">
                      {formatSize(resultSize)}
                    </p>
                  </div>
                </div>

                {isSmaller ? (
                  <div className="mt-4 rounded-xl bg-white p-4">
                    <p className="text-sm font-bold text-emerald-700">
                      {savedPercentage}% smaller
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Saved {formatSize(file.size - resultSize)}
                      {" "}compared with the original PDF.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-amber-200 bg-white p-4">
                    <p className="text-sm font-bold text-amber-900">
                      Your PDF could not be made smaller.
                    </p>

                    <p className="mt-2 text-xs leading-6 text-amber-800">
                      The original may already be optimized, or its
                      contents may not benefit from structural
                      optimization. We recommend downloading the
                      original document.
                    </p>
                  </div>
                )}

                {/* Download */}
                {isSmaller && resultUrl ? (
                  <button
                    type="button"
                    onClick={downloadPDF}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-700"
                  >
                    <Download size={19} />
                    Download Optimized PDF
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={downloadOriginalPDF}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    <Download size={19} />
                    Download Original PDF
                  </button>
                )}

                {/* Try Again */}
                <button
                  type="button"
                  onClick={() => {
                    clearResult();
                    setError("");
                  }}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>

          {/* Privacy Notice */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <ShieldCheck
              size={21}
              className="mt-0.5 shrink-0 text-emerald-600"
            />

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Private browser-based processing
              </h3>

              <p className="mt-1 text-xs leading-6 text-slate-500">
                Your PDF is processed locally in your browser using
                WebAssembly. This tool does not upload your document
                to Nexaimer servers.
              </p>
            </div>
          </div>

          {/* Important Information */}
          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="text-sm font-bold text-amber-900">
              Important: About PDF optimization
            </h3>

            <p className="mt-2 text-xs leading-6 text-amber-800">
              This tool performs structural optimization, not
              page-to-image conversion. It aims to preserve selectable
              text and document structure. However, some PDF features
              may be affected by document rewriting. Always check
              important documents after processing.
            </p>

            <p className="mt-2 text-xs leading-6 text-amber-800">
              File size reduction is not guaranteed. Image-heavy or
              already optimized PDFs may not become smaller.
            </p>
          </div>

          {/* Explore More */}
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
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="container-main text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Nexaimer PDF Tools. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
