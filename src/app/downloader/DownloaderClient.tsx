
"use client";

import { useState } from "react";
import {
  Download,
  Link as LinkIcon,
  ShieldCheck,
  File,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 100 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [
  "pdf",
  "jpg",
  "jpeg",
  "png",
  "webp",
  "zip",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
];

const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/zip",
  "application/x-zip-compressed",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

function getExtension(url: URL) {
  const filename = url.pathname.split("/").pop() || "";
  const match = filename.match(/\.([a-zA-Z0-9]+)$/);

  return match?.[1].toLowerCase() || "";
}

function getFilename(response: Response, url: URL) {
  const disposition = response.headers.get("content-disposition");

  const encoded = disposition?.match(/filename\*=UTF-8''([^;]+)/i);

  if (encoded?.[1]) {
    try {
      return decodeURIComponent(encoded[1].trim());
    } catch {
      // Fall back to the URL filename.
    }
  }

  const regular = disposition?.match(/filename="?([^";]+)"?/i);

  if (regular?.[1]) {
    return regular[1].trim();
  }

  return url.pathname.split("/").pop() || "downloaded-file";
}

function validateUrl(value: string) {
  let url: URL;

  try {
    url = new URL(value.trim());
  } catch {
    throw new Error("Please enter a valid download URL.");
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Only HTTP and HTTPS links are supported.");
  }

  if (url.username || url.password) {
    throw new Error("URLs containing login credentials are not allowed.");
  }

  const hostname = url.hostname.toLowerCase();

  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname.startsWith("10.") ||
    hostname.startsWith("192.168.") ||
    hostname.startsWith("169.254.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(hostname) ||
    hostname === "0.0.0.0"
  ) {
    throw new Error("Local and private network addresses are not allowed.");
  }

  return url;
}

export default function DownloaderClient() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleDownload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!url.trim()) {
      setError("Please paste a download link first.");
      return;
    }

    setLoading(true);

    try {
      const parsedUrl = validateUrl(url);

      const response = await fetch(parsedUrl.toString(), {
        method: "GET",
        mode: "cors",
        credentials: "omit",
        redirect: "follow",
      });

      if (!response.ok) {
        throw new Error(
          `Download failed. The website returned status ${response.status}.`
        );
      }

      if (response.type === "opaque") {
        throw new Error("This website does not allow browser downloads.");
      }

      const contentType = (
        response.headers.get("content-type") || ""
      )
        .split(";")[0]
        .trim()
        .toLowerCase();

      if (
        contentType.startsWith("text/html") ||
        contentType === "application/xhtml+xml"
      ) {
        throw new Error(
          "This link opens a webpage, not a direct downloadable file."
        );
      }

      const contentLength = Number(
        response.headers.get("content-length") || 0
      );

      if (contentLength > MAX_FILE_SIZE) {
        throw new Error("File exceeds the 100 MB download limit.");
      }

      const blob = await response.blob();

      if (blob.size === 0) {
        throw new Error("The downloaded file is empty.");
      }

      if (blob.size > MAX_FILE_SIZE) {
        throw new Error("File exceeds the 100 MB download limit.");
      }

      const extension = getExtension(parsedUrl);

      if (
        !ALLOWED_EXTENSIONS.includes(extension) &&
        !ALLOWED_TYPES.includes(contentType)
      ) {
        throw new Error(
          "Unsupported file type. Please use PDF, images, ZIP or Office documents."
        );
      }

      if (
        contentType &&
        contentType !== "application/octet-stream" &&
        !ALLOWED_TYPES.includes(contentType)
      ) {
        throw new Error(
          "The file's content type is not supported."
        );
      }

      const objectUrl = URL.createObjectURL(blob);
      const filename = getFilename(response, parsedUrl);

      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 30000);

      setSuccess(
        `Download started: ${filename}`
      );
    } catch (err) {
      if (
        err instanceof TypeError &&
        err.message.toLowerCase().includes("fetch")
      ) {
        setError(
          "This website may block browser downloads (CORS), or the link is unavailable. Try another direct file link."
        );
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-16 text-slate-900">
      <div className="mx-auto max-w-4xl">

        <div className="text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            <Download size={16} />
            Free Online Downloader
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Download Files.
            <span className="block text-blue-600">
              Simply and Securely.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-slate-600">
            Paste a supported direct file link and download
            it without registration or download history.
          </p>
        </div>

        <form
          onSubmit={handleDownload}
          className="mt-10 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
        >
          <label
            htmlFor="download-url"
            className="mb-3 block text-sm font-semibold"
          >
            Paste your download URL
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 px-4">
              <LinkIcon
                size={20}
                className="shrink-0 text-slate-400"
              />

              <input
                id="download-url"
                type="url"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  setError("");
                  setSuccess("");
                }}
                placeholder="https://example.com/file.pdf"
                disabled={loading}
                required
                className="h-14 w-full bg-transparent text-sm outline-none"
              />

              {url && (
                <button
                  type="button"
                  onClick={() => {
                    setUrl("");
                    setError("");
                    setSuccess("");
                  }}
                  className="text-slate-400 hover:text-slate-700"
                  aria-label="Clear URL"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" size={19} />
                  Downloading...
                </>
              ) : (
                <>
                  <Download size={19} />
                  Download
                </>
              )}
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={20} className="shrink-0" />
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="mt-5 flex items-start gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700"
            >
              <CheckCircle2 size={20} className="shrink-0" />
              {success}
            </div>
          )}
        </form>

        <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <ShieldCheck size={15} />
            No registration
          </span>
          <span>No download history</span>
          <span>Maximum file size: 100 MB</span>
        </div>

        <section className="mt-16">
          <h2 className="text-center text-2xl font-bold">
            Supported File Types
          </h2>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["PDF", "PDF documents"],
              ["JPG / PNG", "Images"],
              ["ZIP", "Archives"],
              ["DOCX / XLSX", "Office files"],
            ].map(([name, description]) => (
              <div
                key={name}
                className="rounded-xl border border-slate-200 bg-white p-5 text-center"
              >
                <File
                  className="mx-auto mb-3 text-blue-600"
                  size={28}
                />
                <h3 className="font-semibold">{name}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <h2 className="font-semibold text-blue-900">
            Your privacy matters
          </h2>
          <p className="mt-2 text-sm leading-6 text-blue-800">
            Downloads are handled in your browser. Nexaimer
            does not maintain a download history or account
            for this tool. Your browser and the source website
            may still retain their own network or download records.
          </p>
        </div>

        <div className="mt-12 text-center">
          <a
            href="/"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            ← Back to Nexaimer PDF Tools
          </a>
        </div>

      </div>
    </main>
  );
}
