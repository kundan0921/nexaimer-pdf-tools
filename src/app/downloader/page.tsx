
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nexaimer Downloader",
  description: "Free online file downloader by Nexaimer.",
};

export default function DownloaderPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold text-slate-900">
          Nexaimer Downloader
        </h1>

        <p className="mt-4 text-slate-600">
          Download files from supported links without login
          or download history.
        </p>

        <div className="mt-10 rounded-xl border bg-white p-6 shadow-sm">
          <input
            type="url"
            placeholder="Paste your download link here..."
            className="w-full rounded-lg border p-4 outline-none"
          />

          <button
            type="button"
            disabled
            className="mt-4 w-full rounded-lg bg-blue-600 p-4 font-semibold text-white opacity-60"
          >
            Coming Soon
          </button>
        </div>

        <p className="mt-5 text-sm text-slate-500">
          Free · No registration · No download history
        </p>
      </div>
    </main>
  );
}
