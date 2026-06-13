import { setLang } from "./page-translate.js";

const openPanel = document.querySelector('#open-panel');
const rightPanel = document.querySelector('#right-panel');

openPanel.addEventListener('click', () => {
    openPanel.classList.toggle('panel-button-open');
    rightPanel.classList.toggle('panel-open');
});

const languageBlock = document.querySelector('#language-block');
const pageLanguage = localStorage.getItem('lang');
const ruSpan = document.querySelector('#ru');
const enSpan = document.querySelector('#en');
const esSpan = document.querySelector('#es');

const languages = {
    'ru': ruSpan,
    'en': enSpan,
    'es': esSpan
}

languages[pageLanguage].classList.add('selected-lang');

languageBlock.addEventListener('click', event => {
    try {
        const selectLang = event.target.getAttribute('data-lang');

        for(let i = 0; i < languageBlock.childElementCount; i++) {
            languageBlock.children[i].classList.remove('selected-lang');
        }

        const selectedLang = languageBlock.children[selectLang];
        selectedLang.classList.toggle('selected-lang');
        localStorage.setItem('lang', selectLang);
        setLang();
    } catch(err) {
        console.log('Common error:', err.message);
    }
});

// Переключение перевода языка
// Дописать передачу языковых настороек*
const selectModsFolderBtn = document.querySelector('#select-mods-folder');

const switchLangButtons = document.querySelector('#switch-translator-lang-buttons');
const langButtons = document.querySelectorAll('.lang-button');
const languagesArray = [{name: 'English', code: 'en'}, {name: 'Russian', code: 'ru'}, {name: 'Spanish', code: 'es'}];

const langSettings = {
    fromLangCode: 'en',
    toLangCode: 'ru'
}

let langCount = 0;
switchLangButtons.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;

    langCount = (langCount + 1) % languagesArray.length;
    button.textContent = languagesArray[langCount].name;
    button.setAttribute('data-lang', languagesArray[langCount].code);

    langSettings.fromLangCode = langButtons[0].getAttribute('data-lang');
    langSettings.toLangCode = langButtons[1].getAttribute('data-lang');

    console.log(langSettings);
    api.langSettings(langSettings);
});

console.log(api);

selectModsFolderBtn.addEventListener('click', () => {
    api.openFolder();
    // api.langSettings(langSettings);
});

function openUrl(url) {
    api.openUrl(url);
}

document.querySelector('#developer-div').addEventListener('click', () => {
    openUrl('https://github.com/didimul');
});

document.querySelector('#donate-button').addEventListener('click', () => {
    openUrl('https://dalink.to/santaphe');
});