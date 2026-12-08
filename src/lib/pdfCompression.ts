
type QpdfOutputFile = {
  name: string;
  data: Uint8Array;
};

type QpdfResult = {
  exitCode: number;
  stdout: string;
  stderr: string;
  files: QpdfOutputFile[];
};

type QpdfRuntime = {
  load(): Promise<void>;
  exec(
    args: string[],
    options: {
      files: Array<{ name: string; data: Uint8Array }>;
      outputs: string[];
    }
  ): Promise<QpdfResult>;
  dispose(): void;
};

type QpdfBrowserAPI = {
  loadHosted(options: {
    baseUrl: string;
    coreJsUrl: string;
    wasmUrl: string;
  }): QpdfRuntime;
  isSupported(): boolean;
};

declare global {
  interface Window {
    WasmZooQpdf?: QpdfBrowserAPI;
  }
}

export type CompressionResult = {
  data: Uint8Array;
  originalSize: number;
  compressedSize: number;
  savedBytes: number;
  savedPercentage: number;
  isSmaller: boolean;
  message: string;
};

let scriptPromise: Promise<void> | null = null;

async function loadQpdfScript(): Promise<void> {
  if (typeof window === "undefined") {
    throw new Error("PDF compression is only available in a browser.");
  }

  if (window.WasmZooQpdf) return;

  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");

      script.src = "/qpdf/browser-qpdf.js";
      script.async = true;

      script.onload = () => {
        if (window.WasmZooQpdf) {
          resolve();
        } else {
          scriptPromise = null;
          reject(new Error("QPDF browser runtime failed to initialize."));
        }
      };

      script.onerror = () => {
        scriptPromise = null;
        reject(new Error("Could not load the QPDF compression engine."));
      };

      document.head.appendChild(script);
    });
  }

  await scriptPromise;
}

export async function compressPdf(
  file: File
): Promise<CompressionResult> {
  await loadQpdfScript();

  const api = window.WasmZooQpdf;

  if (!api || !api.isSupported()) {
    throw new Error(
      "Your browser does not support the PDF compression engine. Please use a recent version of Chrome, Edge, or Firefox."
    );
  }

  const origin = window.location.origin;

  const runtime = api.loadHosted({
    baseUrl: `${origin}/qpdf/`,
    coreJsUrl: `${origin}/qpdf/qpdf-core.js`,
    wasmUrl: `${origin}/qpdf/qpdf-core.wasm`,
  });

  try {
    const inputBytes = new Uint8Array(await file.arrayBuffer());

    await runtime.load();

    const result = await runtime.exec(
      [
  "--warning-exit-0",
  "/input.pdf",
  "/output.pdf",
  "--recompress-flate",
  "--compression-level=9",
  "--object-streams=generate",
],
      {
        files: [
          {
            name: "/input.pdf",
            data: inputBytes,
          },
        ],
        outputs: ["/output.pdf"],
      }
    );

    if (result.exitCode !== 0 && result.exitCode !== 3) {
  throw new Error(
    result.stderr || "QPDF could not process this PDF."
  );
}

    const outputFile = result.files.find(
      (output) => output.name === "/output.pdf"
    );

    if (!outputFile?.data?.length) {
      throw new Error("The compression engine returned an empty PDF.");
    }

    const compressedBytes = new Uint8Array(outputFile.data);

    const originalSize = file.size;
    const compressedSize = compressedBytes.length;
    const isSmaller = compressedSize < originalSize;

    const savedBytes = Math.max(
      0,
      originalSize - compressedSize
    );

    const savedPercentage =
      originalSize > 0
        ? Number(
            ((savedBytes / originalSize) * 100).toFixed(1)
          )
        : 0;

    return {
      data: compressedBytes,
      originalSize,
      compressedSize,
      savedBytes,
      savedPercentage,
      isSmaller,
      message:
  result.exitCode === 3
    ? "PDF processed with warnings. Please check the downloaded file."
    : isSmaller
      ? "PDF structurally optimized successfully."
      : "This PDF is already optimized, or QPDF could not reduce its size.",
    };
  } finally {
    runtime.dispose();
  }
}
