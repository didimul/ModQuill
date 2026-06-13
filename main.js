const { ipcMain, dialog, shell } = require('electron');
const { app, BrowserWindow } = require('electron/main');
const dialogHandle = require('./dialog');
const { MSG } = require('./backend/msg');

ipcMain.handle('dialog:openFolder', dialogHandle); // open dialog [folder]

ipcMain.on('open-url', (event, url) => { // open url in def browser
    shell.openExternal(url);
});

ipcMain.on('lang-settings', (e, settings) => { // request language settings 
    console.log(settings);
    MSG.emit('lang-settings', settings);
});

const createWindow = () => {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        show: false,
        icon: './media/book.png',
        autoHideMenuBar: true,
        webPreferences: { 
            contextIsolation: true,
            nodeIntegration: false,
            preload: `${__dirname}/preload.js`,
        }
    });

    win.maximize();
    win.show();
    win.webContents.openDevTools();
    win.loadFile('./frontend/index.html');

    MSG.eventNames()

    MSG.on('progress', data => {
        win.webContents.send('trans-progress', data);
    });

    MSG.on('status', data => {
        win.webContents.send('status', data);
    });
}

app.whenReady().then(() => {
    createWindow();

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