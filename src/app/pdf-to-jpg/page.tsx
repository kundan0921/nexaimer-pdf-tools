
"use client";

import { useRef, useState } from "react";
import {
  FileImage,
  Upload,
  Download,
  Trash2,
  Loader2,
  CheckCircle2,
  Image as ImageIcon,
  Archive,
  ShieldCheck,
} from "lucide-react";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import JSZip from "jszip";

pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

type ConvertedPage = {
  pageNumber: number;
  dataUrl: string;
  blob: Blob;
};

export default function PdfToJpgPage() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<ConvertedPage[]>([]);
  const [quality, setQuality] = useState(0.85);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [zipLoading, setZipLoading] = useState(false);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please select a valid PDF file.");
      return;
    }

    if (selectedFile.size > 30 * 1024 * 1024) {
      setError("Maximum file size is 30 MB.");
      return;
    }

    setFile(selectedFile);
    setPages([]);
    setProgress(0);
    setError("");
  };

  const convertPdf = async () => {
    if (!file) return;

    setLoading(true);
    setError("");
    setPages([]);
    setProgress(0);

    try {
      const bytes = await file.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(bytes),
      }).promise;

      if (pdf.numPages > 50) {
        throw new Error("Maximum supported pages are 50.");
      }

      const convertedPages: ConvertedPage[] = [];

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 1.7 });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Could not initialize the image converter.");
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        await page.render({
          canvas,
          canvasContext: context,
          viewport,
        }).promise;

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (result) => {
              if (result) resolve(result);
              else reject(new Error(`Could not convert page ${pageNumber}.`));
            },
            "image/jpeg",
            quality
          );
        });

        const dataUrl = canvas.toDataURL("image/jpeg", quality);

        convertedPages.push({
          pageNumber,
          dataUrl,
          blob,
        });

        setProgress(Math.round((pageNumber / pdf.numPages) * 100));

        canvas.width = 0;
        canvas.height = 0;
        page.cleanup();
      }

      setPages(convertedPages);
      await pdf.destroy();
    } catch (err) {
      console.error("PDF to JPG error:", err);
      setError(
        err instanceof Error ? err.message : "PDF conversion failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const downloadPage = (page: ConvertedPage) => {
    const url = URL.createObjectURL(page.blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `nexaimer-page-${page.pageNumber}.jpg`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const downloadZip = async () => {
    if (!pages.length) return;

    setZipLoading(true);
    setError("");

    try {
      const zip = new JSZip();

      pages.forEach((page) => {
        zip.file(
          `page-${String(page.pageNumber).padStart(2, "0")}.jpg`,
          page.blob
        );
      });

      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });

      const url = URL.createObjectURL(zipBlob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "nexaimer-pdf-images.zip";
      link.click();

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("ZIP download error:", err);
      setError("Could not create the ZIP file. Please try again.");
    } finally {
      setZipLoading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setPages([]);
    setProgress(0);
    setError("");

    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      <div className="container-main pt-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <FileImage size={32} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            PDF to JPG Converter
          </h1>

          <p className="mt-4 text-slate-600">
            Convert every page of your PDF into high-quality JPG images.
            Preview and download individual pages or all pages in one ZIP.
          </p>
        </div>

        <section className="mx-auto mt-10 max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          {!file ? (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex min-h-64 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/50 p-8 text-center transition hover:border-blue-500 hover:bg-blue-50"
            >
              <Upload size={42} className="mb-4 text-blue-600" />
              <span className="text-lg font-semibold text-slate-800">
                Choose a PDF file
              </span>
              <span className="mt-2 text-sm text-slate-500">
                Click to upload · Maximum 30 MB · Maximum 50 pages
              </span>
            </button>
          ) : (
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <FileImage size={25} />
                </div>

                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-800">
                    {file.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    {formatSize(file.size)}
                  </p>
                </div>
              </div>

              <button
                onClick={removeFile}
                disabled={loading || zipLoading}
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                <Trash2 size={16} />
                Remove
              </button>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(event) => handleFile(event.target.files?.[0])}
          />

          {file && (
            <div className="mt-8 border-t border-slate-100 pt-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <label
                  htmlFor="quality"
                  className="font-semibold text-slate-800"
                >
                  JPG Image Quality
                </label>

                <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
                  {quality === 0.95
                    ? "High"
                    : quality === 0.85
                      ? "Recommended"
                      : "Standard"}
                </span>
              </div>

              <input
                id="quality"
                type="range"
                min="0.5"
                max="0.95"
                step="0.05"
                value={quality}
                disabled={loading}
                onChange={(event) => {
                  setQuality(Number(event.target.value));
                  setPages([]);
                }}
                className="mt-4 w-full accent-blue-600"
              />

              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>Smaller file</span>
                <span>Higher image quality</span>
              </div>

              <button
                onClick={convertPdf}
                disabled={loading}
                className="gradient-bg mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Converting... {progress}%
                  </>
                ) : (
                  <>
                    <ImageIcon size={20} />
                    Convert PDF to JPG
                  </>
                )}
              </button>

              {loading && (
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </div>
          )}

          {error && (
            <p className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}
        </section>

        {pages.length > 0 && (
          <section className="mx-auto mt-10 max-w-5xl">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle2 size={21} />
                  <h2 className="text-xl font-bold">
                    Conversion completed!
                  </h2>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  {pages.length} PDF pages converted into JPG images.
                </p>
              </div>

              <button
                onClick={downloadZip}
                disabled={zipLoading}
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700 disabled:opacity-60"
              >
                {zipLoading ? (
                  <Loader2 size={19} className="animate-spin" />
                ) : (
                  <Archive size={19} />
                )}
                Download All ZIP
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => (
                <article
                  key={page.pageNumber}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 p-4">
                    <span className="font-semibold text-slate-800">
                      Page {page.pageNumber}
                    </span>
                    <span className="text-xs text-slate-500">
                      {formatSize(page.blob.size)}
                    </span>
                  </div>

                  <div className="flex h-72 items-center justify-center overflow-hidden bg-slate-100 p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={page.dataUrl}
                      alt={`Converted PDF page ${page.pageNumber}`}
                      className="max-h-full max-w-full object-contain shadow-sm"
                    />
                  </div>

                  <div className="p-4">
                    <button
                      onClick={() => downloadPage(page)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <Download size={17} />
                      Download JPG
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="mx-auto mt-12 max-w-4xl rounded-xl border border-green-100 bg-green-50 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 shrink-0 text-green-700" />
            <div>
              <h3 className="font-semibold text-green-900">
                Private and secure conversion
              </h3>
              <p className="mt-1 text-sm leading-6 text-green-800">
                Your PDF is processed locally in your browser. The PDF is not
                uploaded to our server by this conversion tool.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
