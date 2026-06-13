import { addModTranslatedInfo } from "./createElement.js";
import { correctFilename } from "./correctFilename.js";

const translatedModName = document.querySelector('#translated-mod-name');
const progressLine = document.querySelector('#progress-line');

async function onProgress() {
    await api.status(data => {
        if (data.status) {
            const modName = correctFilename(data.modName);
            addModTranslatedInfo(modName, 'mod-already-translated');
        }
    });

    await api.progress(async data => {
        const percent = data.percent;
        console.log(data);

        const bar = document.querySelector('#progress-bar');
        const text = document.querySelector('#progress-text');

        const validatedPercent = Math.min(100, Math.max(0, percent));
        
        translatedModName.textContent = data.modName;
        bar.style.width = `${validatedPercent}%`;
        text.textContent = `${validatedPercent}%`;
        progressLine.textContent = `${data.count}/${data.modLength}`;

        if (validatedPercent >= 100) {
            const modName = normalizeModName(data.modName);
            addModTranslatedInfo(modName, 'mod-translated');
        }
    });
}

onProgress();