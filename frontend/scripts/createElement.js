import { setLang } from "./page-translate.js";

const modsList = document.querySelector('#translated-list');
const modsInfoTemplate = document.querySelector('#mod-info-template');


export function addModTranslatedInfo(modName, status) {
    const clone = modsInfoTemplate.content.cloneNode(true);

    clone.querySelector('.modname').textContent = modName;
    clone.querySelector('.mod-translated-info').setAttribute('i18n', status);
    modsList.appendChild(clone);

    setLang();
}