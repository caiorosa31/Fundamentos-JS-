function clicou() {
    const input = document.querySelector('.input');
    const botao = document.querySelector('.botao');
    
    if(input.getAttribute('type') === "password") {
        input.setAttribute('type', 'text');
        botao.innerText = "Esconder senha";
    } else if(input.getAttribute('type') == "text") {
        input.setAttribute('type', 'password');
        botao.innerText = "Mostrar senha"; 
    }

}

let botao = document.querySelector('.botao');
botao.addEventListener("click", () => {clicou()});


// .getAttribute pega um atributo do elemento.
//  console.log(input.getAttribute('type'));


// .hasAttribute returna um boolean se o elemento tem o
// atributo escolhido
// if(input.hasAttribute('placeholder')){
//        console.log("tem placeholder");
//    } else {
//        console.log("Não tem placeholder");
//    }


// .setAttribute altera o atributo escolhido do elemento
// input.setAttribute('placeholder', 'Placeholder alterado');