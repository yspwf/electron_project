declare module '*.css';

interface ElectronAPI {
  send: (channel: string, ...args: unknown[]) => void;
  on: (channel: string, listener: (...args: unknown[]) => void) => void;
  invoke: (channel: string, ...args: unknown[]) => Promise<unknown>;
  removeListener: (channel: string, listener: (...args: unknown[]) => void) => void;
}


interface Window {
  electronAPI?: ElectronAPI;
  deleteNote: (id: number) => void;
}
