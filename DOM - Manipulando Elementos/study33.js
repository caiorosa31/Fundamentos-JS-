function clicou() {
    const teste = document.querySelector('#teste');
    const ul = teste.querySelector('ul');

    let newUl = document.createElement("ul");
    ul.before(newUl);

    for(let i = 0; i < 5; i++) {
        let newLi = document.createElement("li");
        newLi.innerHTML = "Item novo " + i;
        newUl.append(newLi);
    }

    

}





// console.log(teste.children[0].children);
    // .children é usado para ver os elementos filhos dentro de uma tag, ele é como um array
    // quando tem mais elementos
    // ele pode ser usado para pegar um item também
    // const ul = teste.children[0];


// .innerHTML pega o conteúdo dentro da tag, mas permite usar html tendo dele
    // console.log(ul.innerHTML);
    // ul.innerHTML = ul.innerHTML + "<li>Item ALTERADO</li>"

// .innerTEXT pega o conteúdo dentro da tag, mas envia usa como texto

// .outerHTML pega o conteúdo dentro da tag, mas pega o html inteiro como tag
// console.log(ul.outerHTML);

// .append adiciona algo no conteudo da tag, mas sem trocar o texto
// ul.children[0].append("(Alterado)")
// o append só serve para texto, não da para usar HTML
// Já o innerHTML troca o conteudo da tag, e essa é a diferença entre os dois

// .createElement é usado para criar um novo elemento HTML
//   let newLi = document.createElement("li");
//   newLi.innerText = "Item adicionado";
//   ul.appendChild(newLi);

// .appendChild usado para adicionar um elemento no final da lista
// ul.appendChild(newLi);

// .prepend mesma coisa do append, mas adiciona o item no inicio da lista
// ul.prepend(newLi);

// .after adiciona um texto depois do elemento selecionado
// ul.after("Texto qualquer");

// .before adiciona um texto antes do elemento selecionado
// ul.before("Texto qualquer");