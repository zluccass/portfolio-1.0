const descricao = document.getElementById("descricao");
const botao = document.getElementById('ver-mais')

function mostrarDescricao() {
    descricao.classList.toggle("aberta");

    if (descricao.classList.contains("aberta")) {
        botaoVerMais.textContent = "- ver menos";
    } else {
        botaoVerMais.textContent = "+ ver mais";
    }
}

botao.addEventListener("click", mostrarDescricao);