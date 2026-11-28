
"use client";

let scriptPromise: Promise<void> | null = null;

function loadQpdfScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("PDF protection is only available in the browser.")
    );
  }

  if (window.WasmZooQpdf) {
    return Promise.resolve();
  }

  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");

      script.src = "/qpdf/browser-qpdf.js";
      script.async = true;

      script.onload = () => {
        if (window.WasmZooQpdf) {
          resolve();
        } else {
          scriptPromise = null;
          reject(
            new Error("Could not initialize the PDF protection engine.")
          );
        }
      };

      script.onerror = () => {
        scriptPromise = null;
        reject(
          new Error("Could not load the PDF protection engine.")
        );
      };

      document.head.appendChild(script);
    });
  }

  return scriptPromise;
}

function generateOwnerPassword(): string {
  const randomBytes = new Uint8Array(32);
  crypto.getRandomValues(randomBytes);

  return Array.from(randomBytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function protectPdf(
  inputBytes: Uint8Array,
  password: string,
  permissions: {
    allowPrinting: boolean;
    allowCopying: boolean;
    allowEditing: boolean;
  }
): Promise<Uint8Array> {
  await loadQpdfScript();

  const api = window.WasmZooQpdf;

  if (!api) {
    throw new Error("The PDF protection engine is unavailable.");
  }

  const origin = window.location.origin;

  const runtime = api.loadHosted({
    baseUrl: `${origin}/qpdf/`,
    coreJsUrl: `${origin}/qpdf/qpdf-core.js`,
    wasmUrl: `${origin}/qpdf/qpdf-core.wasm`,
  });

  try {
    await runtime.load();

    const ownerPassword = generateOwnerPassword();

    const args = [
      "--encrypt",
      `--user-password=${password}`,
      `--owner-password=${ownerPassword}`,
      "--bits=256",
      `--print=${permissions.allowPrinting ? "full" : "none"}`,
      `--extract=${permissions.allowCopying ? "y" : "n"}`,
      `--modify=${permissions.allowEditing ? "all" : "none"}`,
      "--accessibility=y",
      "--",
      "/input.pdf",
      "/protected.pdf",
    ];

    const result = await runtime.exec(args, {
      files: [
        {
          name: "/input.pdf",
          data: inputBytes,
        },
      ],
      outputs: ["/protected.pdf"],
    });

    if (result.exitCode !== 0) {
      throw new Error(
        result.stderr ||
          result.stdout ||
          "QPDF could not protect this PDF."
      );
    }

    const outputFile = result.files?.find(
      (file) => file.name === "/protected.pdf"
    );

    if (!outputFile?.data?.length) {
      throw new Error("The protected PDF could not be generated.");
    }

    return new Uint8Array(outputFile.data);
  } finally {
    runtime.dispose();
  }
}
