
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Settings2, X, ShieldCheck } from "lucide-react";

type ConsentPreferences = {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  savedAt: string;
};

const STORAGE_KEY = "nexaimer-cookie-consent";

export default function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [preferences, setPreferences] =
    useState<ConsentPreferences | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved) as ConsentPreferences;

        if (
          typeof parsed.analytics === "boolean" &&
          typeof parsed.advertising === "boolean"
        ) {
          setPreferences(parsed);
        } else {
          setShowBanner(true);
        }
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }

    setReady(true);
  }, []);

  const savePreferences = (
    analytics: boolean,
    advertising: boolean
  ) => {
    const consent: ConsentPreferences = {
      essential: true,
      analytics,
      advertising,
      savedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch {
      // Preferences remain available for the current page session.
    }

    setPreferences(consent);
    setShowBanner(false);
    setShowSettings(false);
  };

  const acceptAll = () => {
    savePreferences(true, true);
  };

  const rejectOptional = () => {
    savePreferences(false, false);
  };

  const openSettings = () => {
    setShowBanner(true);
    setShowSettings(true);
  };

  if (!ready) return null;

  return (
    <>
      {showBanner && (
        <div className="fixed inset-x-0 bottom-0 z-[100] p-3 sm:p-5">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <Cookie size={24} />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-bold text-slate-900">
                    Your Privacy Choices
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    We use essential technologies to make this website work.
                    With your permission, we may also use analytics and
                    advertising technologies to improve our services and
                    display relevant advertisements.
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Read our{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-cyan-700 hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>

                {showSettings && (
                  <button
                    type="button"
                    onClick={() => setShowSettings(false)}
                    aria-label="Close cookie preferences"
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>

              {showSettings && (
                <div className="mt-6 space-y-4 rounded-xl border border-slate-200 p-4">
                  <h3 className="font-bold text-slate-900">
                    Cookie Preferences
                  </h3>

                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <p className="font-semibold text-slate-800">
                        Essential technologies
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Required for basic website functionality.
                      </p>
                    </div>

                    <span className="text-xs font-bold text-green-700">
                      Always active
                    </span>
                  </div>

                  <label className="flex cursor-pointer items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <p className="font-semibold text-slate-800">
                        Analytics
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Helps us understand website usage and improve our tools.
                      </p>
                    </div>

                    <input
                      type="checkbox"
                      checked={preferences?.analytics ?? false}
                      onChange={(event) =>
                        setPreferences((previous) => ({
                          essential: true,
                          analytics: event.target.checked,
                          advertising: previous?.advertising ?? false,
                          savedAt: previous?.savedAt ?? "",
                        }))
                      }
                      className="h-5 w-5 accent-cyan-600"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-800">
                        Advertising
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Allows advertising technologies where applicable.
                      </p>
                    </div>

                    <input
                      type="checkbox"
                      checked={preferences?.advertising ?? false}
                      onChange={(event) =>
                        setPreferences((previous) => ({
                          essential: true,
                          analytics: previous?.analytics ?? false,
                          advertising: event.target.checked,
                          savedAt: previous?.savedAt ?? "",
                        }))
                      }
                      className="h-5 w-5 accent-cyan-600"
                    />
                  </label>

                  <p className="text-xs leading-5 text-amber-700">
                    These preferences are stored by this website. They do not
                    yet control third-party scripts or send Google consent
                    signals. Those integrations must be configured separately.
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      savePreferences(
                        preferences?.analytics ?? false,
                        preferences?.advertising ?? false
                      )
                    }
                    className="w-full rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-700"
                  >
                    Save My Preferences
                  </button>
                </div>
              )}

              {!showSettings && (
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={acceptAll}
                    className="rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-700"
                  >
                    Accept All
                  </button>

                  <button
                    type="button"
                    onClick={rejectOptional}
                    className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                  >
                    Reject Non-essential
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPreferences((previous) => ({
                        essential: true,
                        analytics: previous?.analytics ?? false,
                        advertising: previous?.advertising ?? false,
                        savedAt: previous?.savedAt ?? "",
                      }));
                      setShowSettings(true);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                  >
                    <Settings2 size={17} />
                    Cookie Preferences
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {!showBanner && preferences && (
        <button
          type="button"
          onClick={openSettings}
          aria-label="Open cookie preferences"
          className="fixed bottom-4 left-4 z-[90] flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-cyan-700 shadow-lg transition hover:bg-cyan-50"
        >
          <ShieldCheck size={21} />
        </button>
      )}
    </>
  );
}
