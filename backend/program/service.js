const fs = require('fs').promises;
const path = require('path');
const jszip = require('jszip');
const { MSG } = require('../msg');

// separate functions
const { translation } = require('./translation');
const { findLangFile } = require('./findLangFile');

// config handling
const EditJSONFile = require('edit-json-file');
const { jsonEditor } = require('./saveLang');
const langCodeJSON = EditJSONFile(path.join(__dirname, '../', 'language', 'language.json'));

// the main service that reads mod files
class Service {
    async #readModLangFile(modsDirPath, modsNameArray) {
        const FROM_LANG = jsonEditor.get('from-lang'); // Сделать так, чтобы эти константы читались каждый раз
        const TO_LANG = jsonEditor.get('to-lang');

        console.log('SERVICE -> Method(read_mod_lang_file):',  modsDirPath, modsNameArray);

        for(let i = 0; i < modsNameArray.length; i++) {
            const modName = modsNameArray[i];

            const data = await fs.readFile(path.join(modsDirPath, modName));
            const zip =  await jszip.loadAsync(data);

            const modHasBeenTranslated = findLangFile(zip, langCodeJSON.get(TO_LANG).langFileName);

            console.log('LANGS ->', FROM_LANG, TO_LANG);
            console.log('LANG FILE NAME ->', langCodeJSON.get(TO_LANG).langFileName);

            if (modHasBeenTranslated) {
                console.log('SERVICE -> has_translated_file:', modHasBeenTranslated);
                MSG.emit('status', {status: true, modName: modName}); // send mod status (mod already has been translated) to client
                continue;
            }

            const filePath = findLangFile(zip, langCodeJSON.get(TO_LANG).langFileName);
            console.log('SERVICE -> file_path:', filePath);

            const langPath = zip.files[filePath].name;
            console.log('SERVICE -> lang_path:', langPath);
            const file = zip.file(langPath);

            if (file) {
                const readedFile = await file.async('string');
                const dataToTranslate = JSON.parse(readedFile);

                MSG.emit('mod-name', modName); // send mod name to client

                const translate = await translation(dataToTranslate, modName);
                const fileName = langCodeJSON.get(TO_LANG).langFileName;

                zip.file(`${langPath.substring(0, langPath.length - 10)}${fileName}`, JSON.stringify(translate, null, 1));
                const buffer = await zip.generateAsync({type: 'nodebuffer', compression: 'DEFLATE'});

                fs.writeFile(path.join(modsDirPath, modName), buffer);
                console.log('SERVICE -> end!');
            } else {
                console.log('SERVICE -> file_not_found');
            }
        }
    }

    async readModsDir(modsDirPath) {
        const modsNameArray = await fs.readdir(modsDirPath);
        const readModLangFile = this.#readModLangFile(modsDirPath, modsNameArray);
        return readModLangFile;
    }
}

console.log('::SERVICE::');

module.exports = { Service };