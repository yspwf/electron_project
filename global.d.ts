interface Window {
  electronAPI: {
    minimize: () => Promise<unknown>;
    maximize: () => Promise<unknown>;
    close: () => Promise<unknown>;
    platform: string;
    node: string;
    electron: string;
    getMessage: () => Promise<unknown>;
  };
}
