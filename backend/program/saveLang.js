const { MSG } = require('../msg');
const path = require('path');
const jsonEditor = require('edit-json-file')(path.join(__dirname, '../', 'language', 'language-conf.json'));

function lang() {
    MSG.on('lang-settings', settings => {
        jsonEditor.set('from_lang', settings.fromLangCode);
        jsonEditor.set('to_lang', settings.toLangCode);
        jsonEditor.save();
        console.log('SAVE LANG ->', settings);
    });
}

module.exports = { lang }