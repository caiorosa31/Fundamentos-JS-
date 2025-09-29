/*
Calcule o preço do imóvel
- m2 = 3.000
- Se tiver 1 quarto, o m2 é 1x
- Se tiver 2 quartoS, o m2 é 1.2x
- Se tiver 3 quartoS, o m2 é 1.5x
Uso da função:
*/

// Com IF e Else

function valorImovel(qtdQuartos, m2) {
    valorM2 = 3000;
    if(qtdQuartos === 1) {
        valor = valorM2 * m2;
        return `Num. Quartos: ${qtdQuartos} | Valor: ${valor}`;
    } else if(qtdQuartos === 2) {
        valor = (valorM2 * m2) * 1.2;
        return `Num. Quartos: ${qtdQuartos} | Valor: ${valor}`;
    } else if(qtdQuartos === 3) {
        valor = (valorM2 * m2) * 1.5;
        return `Num. Quartos: ${qtdQuartos} | Valor: ${valor}`;
    } else if(qtdQuartos != 1 || qtdQuartos != 2 || qtdQuartos != 3) {
        return `Digite uma quantidade de quartos validas [1] [2] [3]`;
    }
}

console.log(valorImovel(3, 123))


// Com switch

function calcularImovel(metragem, quartos) {
    let m2 = 3000;
    let preco = 0;

    switch (quartos) {
        case 1:
        default:
            preco = metragem * m2;
            break;
        case 2:
            preco = metragem * (m2 * 1.2);
            break;
        case 3:
            preco = metragem * (m2 * 1.5);
            break;
    }
    return `Num. Quartos: ${quartos} | Valor: ${preco}`;
}

let metragem = 123;
let quartos = 3;
let preco = console.log(calcularImovel(metragem, quartos));