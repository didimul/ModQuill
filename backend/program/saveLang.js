const {app} = require('electron');
const { MSG } = require('../msg');
const fs = require('fs');
const path = require('path');

const langConfig = {
    from_lang: "en",
    to_lang: "ru"
}

const userDocsPath = app.getPath('documents');
const dirPath = path.join(userDocsPath, 'ModQuill');
const filePath = path.join(userDocsPath, 'ModQuill', 'language-conf.json');

fs.mkdir(dirPath, {recursive: true}, (mkDirError) => {
    if (mkDirError) {
        console.log('mkDir Error:', mkDirError);
        return;
    }

    fs.writeFile(filePath, JSON.stringify(langConfig, null, 1), (writeFileError) => {
        if (writeFileError) {
            console.log('writeFile Error:', writeFileError);
            throw writeFileError;
        }

        console.log('file writed');
    });
});

const configPath = path.join(userDocsPath, 'ModQuill', 'language-conf.json');
const jsonEditor = require('edit-json-file')(configPath);

MSG.on('lang-settings', settings => {
    jsonEditor.set('from_lang', settings.fromLangCode);
    jsonEditor.set('to_lang', settings.toLangCode);
    jsonEditor.save();
    console.log('SAVE LANG ->', settings);
});

function startSaveLangConfig() {
    console.log('::SAVE LANGUAGE SERVICE::');
}

module.exports = { startSaveLangConfig, jsonEditor };