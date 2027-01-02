/* Ver mais e Ver menos */
const descricao = document.getElementById("descricao");
const botaoVerMais = document.getElementById('ver-mais')

function mostrarDescricao() {
    descricao.classList.toggle("aberta");

    if (descricao.classList.contains("aberta")) {
        botaoVerMais.textContent = "- ver menos";
    } else {
        botaoVerMais.textContent = "+ ver mais";
    }
}

botaoVerMais.addEventListener("click", mostrarDescricao);


/* Abrir e fechar galeria */
const galeria = document.getElementById("galeria");
const botaoVerFotos = document.getElementById("ver-fotos");
const botaoFechar = document.getElementById("fechar");

function abrirGaleria() {
    galeria.showModal();
}
function fecharGaleria() {
    galeria.close();
}

botaoVerFotos.addEventListener("click", abrirGaleria);
botaoFechar.addEventListener("click", fecharGaleria);


/* Ampliar as fotos */
const fotoGrande = document.getElementById("foto-grande");
const ampliada = document.getElementById("ampliada");
const fotos = document.querySelectorAll(".grade img");

function ampliarFoto(evento) {
    fotoGrande.src = evento.target.src;
    fotoGrande.alt = evento.target.alt;
    ampliada.showModal();
}

for (let i = 0; i < fotos.length; i++) {
    fotos[i].addEventListener('click', ampliarFoto);
}

function fecharFoto() {
    ampliada.close();
}
ampliada.addEventListener("click", fecharFoto);


/* copiar o e-mail */
const botaoEmail = document.getElementById("copiar-email");
const textoEmail = document.getElementById("texto-email");
const email = textoEmail.textContent;

function voltarEmail() {
    textoEmail.textContent = email;
}

function mostrarAviso() {
    textoEmail.textContent = "E-mail copiado!";
    setTimeout(voltarEmail, 2000);
}

function copiarEmail() {
    navigator.clipboard.writeText(email).then(mostrarAviso)
}

botaoEmail.addEventListener('click', copiarEmail);


/* frase de inicio */
const digitando = document.getElementById("digitando");
const frase = digitando.textContent;

let letras = 0;
let apagando = false;

digitando.textContent = "";

function escrever() {

    if (apagando === false) {
        letras = letras + 1;
    } else {
        letras = letras - 1;
    }

    digitando.textContent = frase.slice(0, letras);

    let tempo = 70;

    if(apagando === true) {
        tempo = 35;
    }

    if (letras === frase.length) {
        apagando = true;
        tempo = 8000;
    }

    if(letras === 0){
        apagando = false;
        tempo = 600;
    }

    setTimeout(escrever, tempo);
}

setTimeout(escrever, 1200);

