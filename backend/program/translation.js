const translator = require('google-translate-api-x');
const { MSG } = require('../msg');

async function googleTranslate(input) {
    try {
        const res = await translator.translate(input, {from: FROM_LANG, to: TO_LANG});
        return res.text;
    } catch(err) {
        console.log('GOOGLE TRANSLATE ERR:', err);
        return input;
    }
}

async function translation(dataToTranslate, modName) {
    const modKeys = Object.keys(dataToTranslate);
    const modValues = Object.values(dataToTranslate);
    const modValuesLength = modValues.length;
    const translatedMod = {}

    let counter = 0;
    for(let i = 0; i < modValuesLength; i++) {
        const data = await googleTranslate(modValues[i]);
        translatedMod[modKeys[i]] = data;

        counter++;
        const percent = Math.round((counter / modValuesLength) * 100);
        const progressData = {count: counter, modLength: modValuesLength, percent: percent, modName: modName}
        MSG.emit('progress', progressData);
    }

    return translatedMod;
}

module.exports = { translation }