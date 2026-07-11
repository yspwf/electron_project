// import { BrowserWindow, app, ipcMain } from 'electron';
// import path from "path";

// let mainWindow: BrowserWindow | null = null;

// function createMainWindow() {
//     if (mainWindow)
//         return;

//     mainWindow = new BrowserWindow({
//         webPreferences: {
//             // 打开这选项，可以在渲染进程使用node
//             // 否则就只能在主进程使用node，所有消息靠进程间通信实现
//             // 但是electron官方非常不推荐，这样不太安全
//             nodeIntegration: true,
//             contextIsolation: true,
//             // preload: path.join(__dirname, './preload.js')
//         },
//         height: 800,
//         width: 1600
//     });

//     // 这里的路径其实是webpack生成之后的指向路径，保持生成前后名字不变的话，就还好
//     mainWindow.loadFile(path.resolve(__dirname, `../index.html`));
//     mainWindow.on('close', () => mainWindow = null);

//     mainWindow.webContents.openDevTools()
// }

// app.on('ready', () => {
//     createMainWindow();
// });

// app.on('window-all-closed', () => {
//     if (process.platform !== 'darwin') {
//         app.quit();
//     }
// });

// app.on('activate', () => {
//     createMainWindow();
// });


import { app, BrowserWindow, ipcMain, Menu, dialog } from 'electron';
import * as path from 'path';

let mainWindow: BrowserWindow | null = null;

const menuTemplate: Electron.MenuItemConstructorOptions[] = [
  {
    label: '文件',  
    submenu: [
      {
        label: '新建窗口',
        accelerator: 'CmdOrCtrl+N',
        click: () => {
          createWindow();
        }
      },
      {
        type: 'separator'
      },
      {
        label: '退出', 
        accelerator: 'CmdOrCtrl+Q',
        click: () => {
          app.quit();
        }
      }
    ]
  },
  {
    label: '查看',
    submenu: [
      {
        label: '刷新',
        accelerator: 'CmdOrCtrl+R',
        role: 'reload',
        // click: () => {
        //   mainWindow?.reload();
        // }
      },
      {
        label: '切换开发者工具',
        accelerator: 'CmdOrCtrl+Shift+I',
        role: 'toggleDevTools',
      }
    ]
  },
  {
    label: '帮助',
    submenu: [
      {
        label: '关于',
        click: () => {
          // 这里可以弹出一个关于窗口，或者显示应用信息
          console.log('Electron App v' + app.getVersion());
        }
      },
      {
        label: '关于备忘录',
        click: () => {
          // 这里可以弹出一个关于窗口，或者显示应用信息
          // console.log('备忘录 v' + app.getVersion());
          dialog.showMessageBox({
            type: 'info',
            title: 'Electron备忘录 v1.0',  
            message: '基于Electron + HTML + CSS + JS开发' + app.getVersion()
          });
        }
      },
      {
        label: '检查更新',
        click: () => {
          // 这里可以触发更新检查逻辑
          console.log('checking for updates...');
        }
      }
    ]
  }
];

const createMenu = () => {
  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      // 开启上下文隔离（安全最佳实践）
      contextIsolation: true,
      // preload 脚本
      preload: path.join(__dirname, './preload.js'),
      // 渲染进程使用 Node 集成（按需决定，这里先关闭）
      nodeIntegration: false,
    },
  });

  // 开发环境：加载 devServer
//   if (process.env.WEBPACK_DEV_SERVER === 'true') {
if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:8080');
    mainWindow.webContents.openDevTools();
  } else {
    // 生产环境：加载打包后的 HTML
    mainWindow.loadFile(path.join(__dirname, './index.html'));
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();
  createMenu();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMain.on('message-from-renderer', (event, arg) => {
  console.log('receive msg:', arg);
  // 可以通过 event.reply 回复，或者使用 event.sender.send
  event.reply('message-from-main', '主进程收到了: ' + arg + '时间' + new Date().toLocaleString() + '，这是回复消息');
});

// 2. 处理 invoke 请求 (双向通信，Promise 模式)
ipcMain.handle('get-version', async (event, arg) => {
  // 这里可以执行耗时操作，比如读取文件、数据库操作
  console.log('deal with invoke request:', arg);
  return app.getVersion(); // 返回 Electron 版本号
});
