// 1. No array abaixo, qual o número que pega a Ferrari?
let carros = ['BMW', 'Ferrari', 'Mercedes'];
console.log('1. ' + carros[1]);

// 2. Troque a Ferrari por Audi

console.log('2. Lista com Audi:');
carros[1] = 'Audi';
console.log(carros);

// 3. Adicione o Volvo na Lista

console.log('3. Lista com Volvo:');
carros.push('Volvo')
console.log(carros);

// 4. Exiba quantos itens tem no array
console.log('4 itens no array');
console.log(`Numero de Carros: ${carros.length}`);