/*
Calcule a porcentagem entre 2 números.
Exemplo: 25% de 40 é 10
Fórmula da porcentagem: (y / x) * 100
Uso da função:
*/

// dando a porcentagem e o numero para ter o resultado
function porcentagem(porcento, numero) {
    let y = porcento / 100;
    let calculo = numero * y;
    return `${porcento}% de ${numero} é ${calculo}`;
}

// dando dois numeros para obter a porcentagem
function porcent(n1, n2) {
    let calculo = (n2 / n1) * 100;
    return `${calculo}% de ${n1} é ${n2}`
}

console.log(porcentagem(100, 50));
console.log(porcent(40, 10));