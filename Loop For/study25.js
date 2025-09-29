/*
    for(let i = 1; i <= 5; i++) {
        console.log(i);
    }
*/

let cores = ['preto', 'branco', 'vermelho', 'verde', 'rosa'];

for(let i = 0; i < cores.length; i++) {
        console.log(cores[i]);
}

//ou
console.log('-=-=-==-=-=-=-==-=-=-=-==-=-=-')

for(let i in cores) {
    console.log(cores[i]);
}

//ou
console.log('-=-=-==-=-=-=-==-=-=-=-==-=-=-')

for(let cor of cores) {
    console.log(cor);
}

console.log('-=-=-==-=-=-=-==-=-=-=-==-=-=-')

let lanches = [
    {nome: 'X-Salada', Qtd: 10},
    {nome: 'X-Burger', Qtd: 6},
    {nome: 'X-Bacon', Qtd: 8}
]

for(let produtos of lanches) {
    console.log(produtos);
    console.log(produtos.nome);
}

console.log('-=-=-==-=-=-=-==-=-=-=-==-=-=-')

for(let i in lanches) {
    console.log(lanches[i]);
    console.log(lanches[i].nome.toUpperCase());
}