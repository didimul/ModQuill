const { dialog } = require('electron');
const startService = require('./backend/program/start');

async function dialogHandle() {
    const {canceled, filePaths} = await dialog.showOpenDialog({properties: ['openDirectory']});

    if (!canceled) {
        console.log('DIALOG::FILE PATH ->', filePaths);
        startService(filePaths[0]);
    }
}

module.exports = dialogHandle;