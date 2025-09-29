let usuarios = ['Maria', 'Isabelli', 'Caio', 'Beth', 'Luiza'];

//mostra os itens no array
console.log(usuarios);
// mostra a quantidade de itens no array
console.log(`Total de usuarios: ${usuarios.length}`);

//usado para adicionar usuario no Array na posição escolhida
usuarios[5] = 'Lais';

console.log(usuarios);
console.log(`Total de usuarios: ${usuarios.length}`);

//Push usado para adicionar usuario no Array
usuarios.push('Jorge');

console.log(usuarios);
console.log(`Total de usuarios: ${usuarios.length}`);

//remove o ultimo item do array
usuarios.pop()

console.log(usuarios);
console.log(`Total de usuarios: ${usuarios.length}`);

//remove o primeiro item do array
usuarios.shift()

console.log(usuarios);
console.log(`Total de usuarios: ${usuarios.length}`);
