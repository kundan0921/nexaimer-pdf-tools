
"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Printer,
  Copy as CopyIcon,
  Pencil,
  ShieldCheck,
  Upload,
  X,
  LoaderCircle,
  FileText,
} from "lucide-react";
import { protectPdf } from "@/lib/protectPdf";

export default function ProtectPdfPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [allowPrinting, setAllowPrinting] = useState(true);
  const [allowCopying, setAllowCopying] = useState(false);
  const [allowEditing, setAllowEditing] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleFileChange = (selectedFile?: File) => {
    setError("");
    setSuccess("");

    if (!selectedFile) return;

    const isPdf =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setError("Please select a valid PDF file.");
      return;
    }

    if (selectedFile.size > 50 * 1024 * 1024) {
      setError("The PDF file must be smaller than 50 MB.");
      return;
    }

    setFile(selectedFile);
  };

  const handleProtect = async () => {
    setError("");
    setSuccess("");

    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    if (!password) {
      setError("Please enter a password.");
      return;
    }

    if (password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setIsProcessing(true);

    try {
      const inputBytes = new Uint8Array(await file.arrayBuffer());

      const pdfHeader = new TextDecoder().decode(
        inputBytes.slice(0, 5)
      );

      if (pdfHeader !== "%PDF-") {
        throw new Error("This file does not appear to be a valid PDF.");
      }

      const protectedPdf = await protectPdf(
        inputBytes,
        password,
        {
          allowPrinting,
          allowCopying,
          allowEditing,
        }
      );

      // Create a fresh ArrayBuffer for Blob compatibility.
      const safePdfBytes = new Uint8Array(protectedPdf.byteLength);
      safePdfBytes.set(protectedPdf);

      const blob = new Blob([safePdfBytes.buffer], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;

      const outputName = file.name.replace(/\.pdf$/i, "");
      link.download = `${outputName}-protected.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      setSuccess(
        "Your PDF has been password protected and downloaded."
      );
    } catch (err) {
      console.error("Protect PDF error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while protecting your PDF."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setError("");
    setSuccess("");
    setPassword("");
    setConfirmPassword("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="container-main py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <LockKeyhole size={32} />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Protect PDF
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              Add a password to your PDF and control what others
              can do with your document.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
            {!file ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex min-h-56 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 text-center transition hover:border-blue-400 hover:bg-blue-50"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm">
                  <Upload size={27} />
                </div>

                <span className="text-lg font-semibold text-slate-800">
                  Choose a PDF file
                </span>

                <span className="mt-2 text-sm text-slate-500">
                  Click to browse · Maximum file size: 50 MB
                </span>
              </button>
            ) : (
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600">
                    <FileText size={25} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-800">
                      {file.name}
                    </p>

                    <p className="text-sm text-slate-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeFile}
                  disabled={isProcessing}
                  aria-label="Remove selected PDF"
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                >
                  <X size={20} />
                </button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(event) =>
                handleFileChange(event.target.files?.[0])
              }
            />

            <div className="mt-7">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <LockKeyhole size={20} className="text-blue-600" />
                Set opening password
              </h2>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="pdf-password"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <input
                      id="pdf-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      placeholder="Enter a strong password"
                      autoComplete="new-password"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>

                  <p className="mt-1.5 text-xs text-slate-500">
                    Use at least 8 characters. Keep this password safe.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="confirm-password"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Confirm password
                  </label>

                  <input
                    id="confirm-password"
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="mb-2 text-lg font-semibold text-slate-900">
                Permission settings
              </h2>

              <p className="mb-4 text-sm text-slate-500">
                Choose which actions are allowed when someone opens the PDF.
              </p>

              <div className="space-y-3">
                <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
                  <span className="flex items-center gap-3">
                    <Printer size={20} className="text-slate-500" />
                    <span>
                      <span className="block font-medium text-slate-800">
                        Allow printing
                      </span>
                      <span className="text-xs text-slate-500">
                        Permit printing the document
                      </span>
                    </span>
                  </span>

                  <input
                    type="checkbox"
                    checked={allowPrinting}
                    onChange={(event) =>
                      setAllowPrinting(event.target.checked)
                    }
                    className="h-5 w-5 accent-blue-600"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
                  <span className="flex items-center gap-3">
                    <CopyIcon size={20} className="text-slate-500" />
                    <span>
                      <span className="block font-medium text-slate-800">
                        Allow copying
                      </span>
                      <span className="text-xs text-slate-500">
                        Permit copying text and images
                      </span>
                    </span>
                  </span>

                  <input
                    type="checkbox"
                    checked={allowCopying}
                    onChange={(event) =>
                      setAllowCopying(event.target.checked)
                    }
                    className="h-5 w-5 accent-blue-600"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
                  <span className="flex items-center gap-3">
                    <Pencil size={20} className="text-slate-500" />
                    <span>
                      <span className="block font-medium text-slate-800">
                        Allow editing
                      </span>
                      <span className="text-xs text-slate-500">
                        Permit modifying the document
                      </span>
                    </span>
                  </span>

                  <input
                    type="checkbox"
                    checked={allowEditing}
                    onChange={(event) =>
                      setAllowEditing(event.target.checked)
                    }
                    className="h-5 w-5 accent-blue-600"
                  />
                </label>
              </div>
            </div>

            {error && (
              <div className="mt-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {success && (
              <div className="mt-6 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                <p>{success}</p>
              </div>
            )}

            <button
              type="button"
              onClick={handleProtect}
              disabled={!file || isProcessing}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <LoaderCircle size={20} className="animate-spin" />
                  Protecting PDF...
                </>
              ) : (
                <>
                  <ShieldCheck size={20} />
                  Protect PDF
                </>
              )}
            </button>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <ShieldCheck size={21} className="mt-0.5 shrink-0 text-blue-600" />

            <div>
              <p className="font-semibold text-slate-800">
                Your files stay on your device
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                PDF processing happens in your browser. Nexaimer does not
                upload your selected document to a server through this tool.
                Permission restrictions depend on the PDF reader and may be
                bypassed by specialized software.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
