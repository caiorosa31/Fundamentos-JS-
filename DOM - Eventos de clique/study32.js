function clicou() {
    console.log('Clicou no botão');
}

// <button class="botao" onclick="clicou()">Clique aqui</button>
//onclick direto no botão


//ou

let botao = document.querySelector('.botao');
botao.addEventListener("click", () => {
        clicou();
});