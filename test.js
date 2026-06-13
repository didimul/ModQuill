const JSON = require('edit-json-file');
const jsonEditor = JSON('./backend/language/language.json');

const input = jsonEditor.get('es');
console.log(input);