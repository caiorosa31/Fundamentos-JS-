
/*

function gravidade() {
    let gravidadeTerra = 9.8;
    console.log('A gravidade do planeta é: ' + gravidadeTerra);
}
gravidade();

*/

function somar(n1, n2) {
    let soma = n1 + n2
    console.log('Resultado: ' + soma);
}

somar(10, 5);

function nomeCompleto(nome, sobrenome) {
    console.log("-=-=-=-=-==-=-=-==-=-=-=-=-=-=");
    return `Nome: ${nome} ${sobrenome}`;
}

let completo = nomeCompleto("Caio", "Rodrigues");
console.log(completo);

function maiorDeIdade(idade) {
    if(idade >= 18) {
        return true;
    } else {
        return false;
    }
}

let verificacao = maiorDeIdade(19) ? "Você é maior de Idade" : "Você é menor de Idade";
console.log(verificacao);