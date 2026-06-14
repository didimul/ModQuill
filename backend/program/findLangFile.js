function findLangFile(zip, lang) {
    const keys = Object.keys(zip.files);
    const key = keys.find(key => key.includes(lang));
    return key;
}

module.exports = { findLangFile }