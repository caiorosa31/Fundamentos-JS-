let pessoa = {
    nome: 'Caio',
    sobrenome: 'Rodrigues',
    idade: 19,
    nomeCompleto: function() {
        return `${this.nome} ${this.sobrenome}`;
        //this é como se fizesse pessoa.nome, porém
        // se usar pessoa.nome da erro porque o objeto
        // ta sendo criado agora, mas usando o this
        // é possivel pegar os itens já criados
    }
}

console.log(pessoa.nomeCompleto());