let fruits = ['maça', 'Uva', 'Banana', 'Laranja'];

// filtra os itens dentro do array
// Aqui está filtrando os itens que tem mais de 4 letras
let bigFruits = fruits.filter((item) => {
    if(item.length > 4) {
        return true;
    } else {
        return false;
    }
})

console.log(bigFruits);



// Verifica se todos os itens são maior que 3
// retorna true ou false
// o Every significa todos, faz a verificação em todos os itens
let ok = fruits.every((value) => {
    return value.length > 3;
});

if(ok) {
    console.log('Todos os itens são maior que 3');
} else {
    console.log('Nem todos os itens são maior que 3');
}



// Verifica se algum dos itens são maior que 3
// retorna true ou false
// o Some significa Algum
let okk = fruits.some((value) => {
    return value.length > 3;
});

if(okk) {
    console.log('Algum item é maior que 3');
} else {
    console.log('Nenhum item é maior que 3');
}


//Verifica se tem um determinado item no array
if(fruits.includes('Uva')) {
    console.log('Tem sim');
} else {
    console.log('Não tem');
}