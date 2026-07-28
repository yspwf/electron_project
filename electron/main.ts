import { app, BrowserWindow, ipcMain, session } from 'electron';
import { join } from 'node:path';
import si from 'systeminformation';

import { menuSet } from './menu';

// import log from 'electron-log';
// // log.info('App starting...');
// // log.warn('something might be wrong');
// // log.error(new Error('error'));

//   // 日志文件等级，默认值：false
//   log.transports.file.level = 'debug';
//   // 日志控制台等级，默认值：false
//   log.transports.console.level = 'debug';
//   // 日志文件名，默认：main.log
//   log.transports.file.fileName = 'main.log';
//   // 日志格式，默认：[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}
//   log.transports.file.format = '[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}';
//   // 日志大小，默认：1048576（1M），达到最大上限后，备份文件并重命名为：main.old.log，有且仅有一个备份文件
//   log.transports.file.maxSize = 1048576;
//   // 日志文件位置：C:\Users\%USERPROFILE%\AppData\Roaming\Electron\logs
//   // 完整的日志路径：log.transports.file.file，优先级高于 appName、fileName
 
//   // 日志范围
//   const userLog = log.scope('xxw');
 
//   log.error('Hello, log error');
//   log.warn('Hello, log warn');
//   log.info('Hello, log info');
//   log.verbose('Hello, log verbose');
//   log.debug('Hello, log debug');
//   log.silly('Hello, log silly');
//   log.info('中文');
 
//   userLog.info('指定范围的日志');

// import { logger } from './logger';
// logger.info('App initialized');
// logger.error('Hello, log error');
// logger.warn('Hello, log warn');
// logger.info('Hello, log info');
// logger.verbose('Hello, log verbose');
// logger.debug('Hello, log debug');
// logger.silly('Hello, log silly');
// logger.info('中文');

import initLogger from './logger';
const logger = initLogger();

logger.info('App initialized');
logger.info('App initialized');
logger.error('Hello, log error');
logger.warn('Hello, log warn');
logger.info('Hello, log info');
logger.verbose('Hello, log verbose');
logger.debug('Hello, log debug');
logger.silly('Hello, log silly');
logger.info('中文');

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
    // frame: false,// 无边框
    // show: false,
    // modal: true,
    // parent: mainWindow.mainWindow,//指定父窗口
    // icon: iconPath,// 窗口图标
    // disableAutoHideCursor: true,// 是否在打字时隐藏光标
    // resizable: false,//窗口大小是否可调整
    // movable: false,//窗口是否可移动
    // alwaysOnTop: true,// 窗口是否永远在别的窗口的上面
    // fullscreenable: false,//窗口是否可以进入全屏状态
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
//    mainWindow.loadFile(join(__dirname, '../flutterWeb/index.html'));

    mainWindow.loadFile(join(__dirname, '../renderer/index.html'));
    mainWindow.webContents.openDevTools();

    mainWindow.on('ready-to-show', () => {
        mainWindow?.show();
    })

    // require('electron-reload')(__dirname, {
    //     electron: join(__dirname, '..', 'node_modules', '.bin', 'electron'),
    //     hardResetMethod: 'exit'
    // });

}

app.whenReady().then(() => {
    createWindow()
    menuSet()
});


// 【关键补充】监听 Flutter 的 get-message 调用
ipcMain.handle('get-message', () => {
  return 'Hello from Electron!'; // 返回给 Flutter 的消息
});

ipcMain.handle('cpuLoad', async () => {
  return await si.currentLoad();
});

ipcMain.handle('mem', async () => {
  return await si.mem();
});

ipcMain.handle('disks', async () => {
  return await si.fsSize();
});


app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});



