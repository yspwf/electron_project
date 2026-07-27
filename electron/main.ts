import { app, BrowserWindow, ipcMain, session } from 'electron';
import { join } from 'node:path';

app.disableHardwareAcceleration();
app.commandLine.appendSwitch('disable-gpu');
app.setPath('userData', join(process.cwd(), '.electron-user-data'));

let mainWindow: BrowserWindow | null = null;

async function createWindow() {
  await session.defaultSession.clearStorageData({
    storages: ['serviceworkers', 'cachestorage'],
  });

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      preload: join(__dirname, '../electron-preload/preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

//   if (process.env.VITE_DEV_SERVER_URL) {
//     mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
//     mainWindow.webContents.openDevTools();
//   } else {
//     mainWindow.loadFile(join(__dirname, '../renderer/index.html'));
//   }

//    mainWindow.loadURL('file://' + join(__dirname, '../flutterWeb/index.html'));
   mainWindow.loadFile(join(__dirname, '../flutterWeb/index.html'));
    mainWindow.webContents.openDevTools();
}

app.whenReady().then(createWindow);


// 【关键补充】监听 Flutter 的 get-message 调用
ipcMain.handle('get-message', () => {
  return 'Hello from Electron!'; // 返回给 Flutter 的消息
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
