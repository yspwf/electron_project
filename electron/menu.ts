import { Menu, dialog, BrowserWindow, type MenuItemConstructorOptions, app } from 'electron';

export const menuSet = () => {
    const template: MenuItemConstructorOptions[] = [
        {
            label: '文件',//一级菜单名称
            submenu: [ //定义子菜单
                {
                    label: '打开新窗口',
                    accelerator: 'CmdOrCtrl+N',  // 快捷键
                    click: () => {  //添加点击事件
                        let win:BrowserWindow | null = new BrowserWindow({
                            width: 500,
                            height: 500,
                            webPreferences: {
                                nodeIntegration: true
                            }
    
                        })
                        win.loadFile("newWindow.html")
                        win.on("closed", () => {
                            win = null
                        });
                    }
                },
                { label: '菜单A2' },
                { label: '新建', click: () => console.log('新建文件') },
                { 
                    label: '打开', 
                    accelerator: 'CmdOrCtrl+O',
                    click: async () => {
                        // const { dialog } = require('electron')
                        const result = await dialog.showOpenDialog({ properties: ['openFile'] })
                         console.log(result.filePaths)
                        }
                    },
                { type: 'separator' },
                { label: '退出', role: 'quit' }
            ]
        },
        {
            label:"编辑",
            submenu: [
                { label: '撤销', role: 'undo' },
                { label: '重做', role: 'redo' },
                { type: 'separator' },
                { label: '剪切', role: 'cut' },
                { label: '复制', role: 'copy' },
                { label: '粘贴', role: 'paste' }
            ]
        },
        {
            label: "帮助",
            role: 'help',
            submenu: [
                {
                    label: '关于electronapp',
                    click() {
                        dialog.showMessageBox({
                            message: '这是一个Electron应用！',
                            type: 'info',
                            title: 'electron应用'
                        });
                    }
                },
                {
                    label: '关于electronapp',
                    click() {
                        dialog.showMessageBox({
                            type: 'info',
                            title: 'Electron备忘录 v1.0',  
                            message: '基于Electron + HTML + CSS + JS开发' + app.getVersion()
                        });
                    }
                }
            ]
        }
    ];

  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}
