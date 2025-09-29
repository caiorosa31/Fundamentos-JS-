let fruits = ['maça', 'Uva', 'Banana', 'Laranja'];

// Ordena em ordem ascendente (1..) (a..)
fruits.sort();

// Inverte a ordem
fruits.reverse();

console.log(fruits);

console.log('-=-=-==-=-=-==-=-=-=-=-=-==-=-=-==-=')

let cars = [
    {brand: 'McLaren', year: 2022},
    {brand: 'Ferrari', year: 2025},
    {brand: 'Porsche', year: 2020}
]

// Usa uma arrow function para ordenar os carros 
// por ano fazendo uma verificação
cars.sort((a, b) => {
    if(a.year > b.year) {
        return 1;
    } else if(a.year < b.year) {
        return -1;
    } else {
        return 0;
    }
});

// ou

/*
    cars.sort((a, b) => {
        // aqui ele ffaz a conta pegando os anos e se for positivo o 
        // item vai pra cima e se for negativo vai pra baixo
        return a.year - b.year
    })
*/

console.log(cars);