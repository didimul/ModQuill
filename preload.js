const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    openFolder: () => ipcRenderer.invoke('dialog:openFolder'),
    progress: (callback) => ipcRenderer.on('trans-progress', (event, value) => callback(value)),
    status: (callback) => ipcRenderer.on('status', (event, value) => callback(value)),
    openUrl: (url) => ipcRenderer.send('open-url', url),
    langSettings: (settings) => ipcRenderer.send('lang-settings', settings),
});
