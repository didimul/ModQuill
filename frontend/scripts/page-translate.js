function languages() {
    return {
        'ru': {
            'select-folder': 'Выберите папку, где у вас моды',
            'progress-line': 'Строк:',
            'docs': 'Документация',
            'about': 'О ModQuill',
            'mod-translated': 'Мод переведен',
            'mod-already-translated': 'Мод уже переведен',
        },
    
        'en': {
            'select-folder': 'Select the folder where your mods',
            'progress-line': 'Lines:',
            'docs': 'Documentation',
            'about': 'About ModQuill',
            'mod-translated': 'Mod translated',
            'mod-already-translated': 'Mod already translated',
        },

        'es': {
            'select-folder': 'Selecciona la carpeta donde tienes tus mods',
            'progress-line': 'Segmentos:',
            'docs': 'Documentación',
            'about': 'Sobre ModQuill',
            'mod-translated': 'Mod traducido',
            'mod-already-translated': 'Mod ya traducido',
        }
    }
}

function setLang() {
    const elements = document.querySelectorAll('[i18n]');

    elements.forEach(el => {
        const key = el.getAttribute('i18n');

        const lang = localStorage.getItem('lang');
        el.textContent = languages()[lang][key];
    });
}

export { setLang };