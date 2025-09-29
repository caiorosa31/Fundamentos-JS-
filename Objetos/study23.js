let personagem = {
    nome: 'Caio',
    idade: 19,
    pais: 'Brasil',
    caracteristicas: {
        forca: 20,
        magia: 8,
        stamina: 15,
        armas: ['Espada', 'Cajado']

    }
}

console.log(personagem);
console.log(personagem.nome);
console.log(personagem.idade);
console.log(personagem.pais);

console.log(`${personagem.nome} tem ${personagem.idade} anos`);

console.log('Forca ' + personagem.caracteristicas.forca)
console.log('Magia ' + personagem.caracteristicas.magia)
console.log('Stamina ' + personagem.caracteristicas.stamina)
console.log(personagem.caracteristicas.armas)

// Alterado nome do Personagem
personagem.nome = 'Pedro';
console.log(personagem);

// Alterado força do Personagem
personagem.caracteristicas.forca += 5;
console.log(personagem.caracteristicas.forca);

personagem.caracteristicas.armas.push('Arco e Flecha');
console.log(personagem.caracteristicas.armas);

let vilao = {
    nome: 'Juruna',
    idade: 476,
    carros: [
        {modelo: 'Ferrari', cor: 'preto'},
        {modelo: 'Audi', cor: 'Branco'}
    ]
}
console.log(vilao);
console.log(vilao.carros[1].modelo);
console.log(vilao.carros[0].cor);