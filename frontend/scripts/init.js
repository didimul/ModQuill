import { setLang } from "./page-translate.js";

if (!localStorage.getItem('lang')) {
    localStorage.setItem('lang', navigator.language);
}

const pfp = document.querySelector('#pfp');
const user = document.querySelector('#user');
const name = document.querySelector('#name');

async function getDevData() {
    const url = 'https://api.github.com/users/didimul';

    const res = await fetch(url);
    const data = await res.json()
    console.log(data);

    const dataToSave = {
        pfp: data.avatar_url, 
        user: data.login, 
        name: data.name
    }

    localStorage.setItem('author-data', JSON.stringify(dataToSave));
}

if (!localStorage.getItem('author-data')) {
    console.log('request');
    await getDevData();
    await setAuthor();
} else {
    console.log('set');
    setAuthor();
}

async function setAuthor() {
    const storage = await JSON.parse(localStorage.getItem('author-data'));
    pfp.src = storage.pfp 
    user.textContent = storage.user;
    name.textContent = storage.name;
}

setLang();