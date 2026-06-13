const fs = require('fs').promises;
const path = require('path');
const jszip = require('jszip');
const translator = require('google-translate-api-x');
const EditJsonFile = require('edit-json-file');
const { MSG } = require('../msg');
const jsonEditor = EditJsonFile('../language/language-conf.json');

class Service { // нужно сделать: прочитать языковой файл и переводить по тому языку. (Убрать language с аргументов и со старого кода)
    async #googleTranslate(input, FROM_LANG, TO_LANG) {
        try {
            const res = await translator.translate(input, {from: FROM_LANG, to: TO_LANG});
            return res.text;
        } catch(err) {
            console.log('GOOGLE TRANSLATE ERR:', err);
            return input;
        }
    }

    async #translation(dataToTranslate, modName) {
        const modKeys = Object.keys(dataToTranslate);
        const modValues = Object.values(dataToTranslate);
        const modValuesLength = modValues.length;
        const translatedMod = {}

        let counter = 0;
        for(let i = 0; i < modValuesLength; i++) {
            const data = await this.#googleTranslate(modValues[i], languages.fromLang, languages.toLang);
            translatedMod[modKeys[i]] = data;

            counter++;
            const percent = Math.round((counter / modValuesLength) * 100);
            const progressData = {count: counter, modLength: modValuesLength, percent: percent, modName: modName}
            MSG.emit('progress', progressData);
        }

        return translatedMod;
    }

    #findLangFile(zip, lang) {
        const keys = Object.keys(zip.files);
        const key = keys.find(key => key.includes(lang));
        return key;
    }

    async #readModLangFile(modsDirPath, modsNameArray) {
        console.log('SERVICE -> Method(read_mod_lang_file):',  modsDirPath, modsNameArray);

        for(let i = 0; i < modsNameArray.length; i++) {
            const modName = modsNameArray[i];

            const data = await fs.readFile(path.join(modsDirPath, modName));
            const zip =  await jszip.loadAsync(data);

            const hasRuFile = this.#findLangFile(zip, 'ru_ru.json');

            if (hasRuFile) {
                console.log('SERVICE -> has_ru_file:', hasRuFile);
                MSG.emit('status', {status: true, modName: modName});
                continue;
            }

            const filePath = this.#findLangFile(zip, 'en_us.json');
            console.log('SERVICE -> file_path:', filePath);

            const langPath = zip.files[filePath].name;
            console.log('SERVICE -> lang_path:', langPath);
            const file = zip.file(langPath);

            if (file) {
                const readedFile = await file.async('string');
                const json = JSON.parse(readedFile);

                MSG.emit('mod-name', modName);

                const translate = await this.#translation(json, modName);
                zip.file(`${langPath.substring(0, langPath.length - 10)}${languages.langFile}`, JSON.stringify(translate, null, 1));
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

module.exports = { Service };