
"use client";

import { useRef, useState } from "react";
import {
  ImagePlus,
  Upload,
  FileImage,
  FileText,
  Trash2,
  Download,
  ArrowUp,
  ArrowDown,
  Loader2,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { PDFDocument, PageSizes, degrees } from "pdf-lib";

type ImageItem = {
  id: string;
  file: File;
  preview: string;
};

type PageSizeOption = "A4" | "Letter" | "Fit";

export default function JpgToPdfPage() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [images, setImages] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<PageSizeOption>("A4");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">(
    "portrait"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const addImages = (files: FileList | null) => {
    if (!files) return;

    setError("");
    setSuccess(false);

    const selected = Array.from(files);
    const validImages: ImageItem[] = [];

    for (const file of selected) {
      if (!["image/jpeg", "image/jpg"].includes(file.type)) {
        setError("Only JPG and JPEG images are supported.");
        continue;
      }

      if (file.size > 15 * 1024 * 1024) {
        setError(`${file.name} is larger than 15 MB and was skipped.`);
        continue;
      }

      validImages.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        file,
        preview: URL.createObjectURL(file),
      });
    }

    setImages((previous) => {
      const combined = [...previous, ...validImages];

      if (combined.length > 50) {
        validImages.forEach((image) => URL.revokeObjectURL(image.preview));
        setError("Maximum 50 images are allowed.");
        return previous;
      }

      return combined;
    });
  };

  const removeImage = (id: string) => {
    setImages((previous) => {
      const target = previous.find((image) => image.id === id);
      if (target) URL.revokeObjectURL(target.preview);
      return previous.filter((image) => image.id !== id);
    });

    setSuccess(false);
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    setImages((previous) => {
      const next = [...previous];
      const targetIndex = index + direction;

      if (targetIndex < 0 || targetIndex >= next.length) return previous;

      [next[index], next[targetIndex]] = [
        next[targetIndex],
        next[index],
      ];

      return next;
    });

    setSuccess(false);
  };

  const clearImages = () => {
    images.forEach((image) => URL.revokeObjectURL(image.preview));
    setImages([]);
    setSuccess(false);
    setError("");

    if (inputRef.current) inputRef.current.value = "";
  };

  const generatePdf = async () => {
    if (!images.length) {
      setError("Please upload at least one JPG image.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const pdfDoc = await PDFDocument.create();

      for (const item of images) {
        const imageBytes = await item.file.arrayBuffer();
        const embeddedImage = await pdfDoc.embedJpg(imageBytes);

        let pageWidth: number;
        let pageHeight: number;

        if (pageSize === "A4") {
          [pageWidth, pageHeight] = PageSizes.A4;
        } else if (pageSize === "Letter") {
          [pageWidth, pageHeight] = PageSizes.Letter;
        } else {
          pageWidth = embeddedImage.width;
          pageHeight = embeddedImage.height;
        }

        if (pageSize !== "Fit") {
          if (orientation === "landscape") {
            [pageWidth, pageHeight] = [
              Math.max(pageWidth, pageHeight),
              Math.min(pageWidth, pageHeight),
            ];
          } else {
            [pageWidth, pageHeight] = [
              Math.min(pageWidth, pageHeight),
              Math.max(pageWidth, pageHeight),
            ];
          }
        }

        const page = pdfDoc.addPage([pageWidth, pageHeight]);

        const margin = pageSize === "Fit" ? 0 : 24;
        const availableWidth = pageWidth - margin * 2;
        const availableHeight = pageHeight - margin * 2;

        const scale = Math.min(
          availableWidth / embeddedImage.width,
          availableHeight / embeddedImage.height
        );

        const drawWidth = embeddedImage.width * scale;
        const drawHeight = embeddedImage.height * scale;

        page.drawImage(embeddedImage, {
          x: (pageWidth - drawWidth) / 2,
          y: (pageHeight - drawHeight) / 2,
          width: drawWidth,
          height: drawHeight,
          rotate: degrees(0),
        });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as BlobPart], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "nexaimer-images-to-pdf.pdf";
      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setSuccess(true);
    } catch (err) {
      console.error("JPG to PDF error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Could not generate the PDF. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      <div className="container-main pt-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <FileText size={32} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            JPG to PDF Converter
          </h1>

          <p className="mt-4 text-slate-600">
            Convert multiple JPG images into one PDF document. Arrange your
            images, choose the page size and download your PDF.
          </p>
        </div>

        <section className="mx-auto mt-10 max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex min-h-48 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/50 p-8 text-center transition hover:border-blue-500 hover:bg-blue-50"
          >
            <Upload size={38} className="mb-4 text-blue-600" />
            <span className="text-lg font-semibold text-slate-800">
              Choose JPG images
            </span>
            <span className="mt-2 text-sm text-slate-500">
              Multiple images supported · Maximum 50 images · 15 MB each
            </span>
          </button>

          <input
            ref={inputRef}
            type="file"
            accept=".jpg,.jpeg,image/jpeg"
            multiple
            className="hidden"
            onChange={(event) => {
              addImages(event.target.files);
              event.target.value = "";
            }}
          />

          {images.length > 0 && (
            <>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-semibold text-slate-800">
                    Selected images ({images.length})
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Use the arrows to change PDF page order.
                  </p>
                </div>

                <button
                  onClick={clearImages}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 size={16} />
                  Clear all
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {images.map((image, index) => (
                  <div
                    key={image.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
                  >
                    <span className="w-7 shrink-0 text-center text-sm font-bold text-slate-400">
                      {index + 1}
                    </span>

                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.preview}
                        alt={image.file.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {image.file.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatSize(image.file.size)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        onClick={() => moveImage(index, -1)}
                        disabled={index === 0 || loading}
                        aria-label="Move image up"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      >
                        <ArrowUp size={17} />
                      </button>

                      <button
                        onClick={() => moveImage(index, 1)}
                        disabled={index === images.length - 1 || loading}
                        aria-label="Move image down"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      >
                        <ArrowDown size={17} />
                      </button>

                      <button
                        onClick={() => removeImage(image.id)}
                        disabled={loading}
                        aria-label="Remove image"
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-30"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <h2 className="font-semibold text-slate-800">
                  PDF page settings
                </h2>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pageSize"
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Page size
                    </label>
                    <select
                      id="pageSize"
                      value={pageSize}
                      disabled={loading}
                      onChange={(event) => {
                        setPageSize(event.target.value as PageSizeOption);
                        setSuccess(false);
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-blue-500"
                    >
                      <option value="A4">A4</option>
                      <option value="Letter">US Letter</option>
                      <option value="Fit">Fit to image</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="orientation"
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Orientation
                    </label>
                    <select
                      id="orientation"
                      value={orientation}
                      disabled={loading || pageSize === "Fit"}
                      onChange={(event) => {
                        setOrientation(
                          event.target.value as "portrait" | "landscape"
                        );
                        setSuccess(false);
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-blue-500 disabled:bg-slate-100"
                    >
                      <option value="portrait">Portrait</option>
                      <option value="landscape">Landscape</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={generatePdf}
                  disabled={loading || images.length === 0}
                  className="gradient-bg mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Creating PDF...
                    </>
                  ) : (
                    <>
                      <Download size={20} />
                      Convert JPG to PDF
                    </>
                  )}
                </button>
              </div>
            </>
          )}

          {error && (
            <p className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <div className="mt-5 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
              <CheckCircle2 size={20} />
              Your PDF has been generated and downloaded successfully.
            </div>
          )}
        </section>

        <div className="mx-auto mt-12 max-w-4xl rounded-xl border border-green-100 bg-green-50 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 shrink-0 text-green-700" />
            <div>
              <h3 className="font-semibold text-green-900">
                Private image conversion
              </h3>
              <p className="mt-1 text-sm leading-6 text-green-800">
                Images are processed locally in your browser. This tool does
                not upload your images to our server.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
