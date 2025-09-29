let fruits = ['maça', 'Uva', 'Banana', 'Laranja'];

console.log(fruits);
console.log(`Quantidade de itens no array: ${fruits.length}`);
console.log('-==--==-=-=-=-=-==-=-=-==-=-=-=-=-==-=-=-=')
//push adiciona um item novo no array
fruits.push('Kiwi')
console.log(fruits);
console.log(`Quantidade de itens no array: ${fruits.length}`);

console.log('-==--==-=-=-=-=-==-=-=-==-=-=-=-=-==-=-=-=')
//pop apaga o ultimo item do array
fruits.pop();
console.log(fruits);
console.log(`Quantidade de itens no array: ${fruits.length}`);

console.log('-==--==-=-=-=-=-==-=-=-==-=-=-=-=-==-=-=-=')
//shift apaga o primeiro item do array
fruits.shift();
console.log(fruits);
console.log(`Quantidade de itens no array: ${fruits.length}`);

console.log('-==--==-=-=-=-=-==-=-=-==-=-=-=-=-==-=-=-=')
// Join é de junção, ele cria uma concatenação
console.log(fruits.join(' -> '));
console.log(`Quantidade de itens no array: ${fruits.length}`);

console.log('-==--==-=-=-=-=-==-=-=-==-=-=-=-=-==-=-=-=')
fruits[0] = 'Pêra';
console.log(fruits);
console.log(`Quantidade de itens no array: ${fruits.length}`);

console.log('-==--==-=-=-=-=-==-=-=-==-=-=-=-=-==-=-=-=')
fruits[fruits.length - 1] = 'Maracúja';
console.log(fruits);
console.log(`Quantidade de itens no array: ${fruits.length}`);
