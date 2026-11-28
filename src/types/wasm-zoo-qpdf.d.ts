
declare module "@wasm-zoo/qpdf" {
  export interface QpdfOutputFile {
    name: string;
    data: Uint8Array;
  }

  export interface QpdfResult {
    exitCode: number;
    stdout: string;
    stderr: string;
    files: QpdfOutputFile[];
  }

  export interface QpdfRuntime {
    exec(
      args: string[],
      options: {
        files: Array<{ name: string; data: Uint8Array }>;
        outputs: string[];
      }
    ): Promise<QpdfResult>;
    dispose(): void;
  }

  export function load(): Promise<QpdfRuntime>;
  export function isSupported(): boolean;
}
