import { contextBridge, ipcRenderer } from 'electron';

// 安全地暴露 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // sendMessage: (channel: string, data: any) => {
  //   ipcRenderer.send(channel, data);
  // },
  // invoke: async (channel: string, data: any) => {
  //   return await ipcRenderer.invoke(channel, data);
  // },

  send: (channel: string, ...args: unknown[]) => {
    ipcRenderer.send(channel, ...args);
  },
  on: (channel: string, listener: (...args: unknown[]) => void) => {
    ipcRenderer.on(channel, (_event, ...args) => listener(...args));
  },
  invoke: async (channel: string, ...args: unknown[]) => {
    return await ipcRenderer.invoke(channel, ...args);
  },
  removeListener: (channel: string, listener: (...args: unknown[]) => void) => {
    ipcRenderer.removeListener(channel, listener);
  }
});