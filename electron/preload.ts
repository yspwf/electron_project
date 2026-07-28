import { contextBridge, ipcRenderer } from 'electron';

// 暴露安全的 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 窗口控制
  minimize: () => ipcRenderer.invoke('window:minimize'),
  maximize: () => ipcRenderer.invoke('window:maximize'),
  close: () => ipcRenderer.invoke('window:close'),

  //
  cpuLoad: () => ipcRenderer.invoke('cpuLoad'),
  mem: () => ipcRenderer.invoke('mem'),
  disks: () => ipcRenderer.invoke('disks'),
  
  // 平台信息
  platform: process.platform,
  node: process.versions.node,
  electron: process.versions.electron,
  getMessage: () => ipcRenderer.invoke('get-message'),
  invoke: (method: any, args: any) => ipcRenderer.invoke(method, args), // 暴露 invoke 方法
});