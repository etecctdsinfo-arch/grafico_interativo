import { dados } from "./bd.js";

let btns = document.querySelectorAll('.divButtons button');
let iframe = document.querySelector('iframe');

btns.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
        let link = "http://127.0.0.1:5500/index.html"
        let textoButton = e.target.innerText;
        link += `?titulo=${textoButton}&index=${index}`;
        iframe.src = link;
    });
});




