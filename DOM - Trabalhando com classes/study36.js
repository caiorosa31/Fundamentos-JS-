function clicou() {
    const button = document.querySelector('button');

    //pega a lista de classes que esse item tem
    console.log(button.classList);

    //adiciona uma nova classe no item
    button.classList.add('rosa');

    //pega a lista de classes que esse item tem
    console.log(button.classList);

    //remove uma classe no item
    button.classList.remove('azul');

    //pega a lista de classes que esse item tem
    console.log(button.classList);

    //Fazer inversão de classe
    if(button.classList.contains('verde')) {
        button.classList.add('azul');
        button.classList.remove('verde');
    } else {
        button.classList.add('verde');
        button.classList.remove('azul');
    }

    //inversão de classe simplificado
    if(button.classList.contains('botao')) {
        button.classList.replace('botao', 'butao');
    } else {
        button.classList.replace('butao', 'botao');
    }

    //se tiver essa classe, o toggle() remove ela
    //se não tiver essa classe, o toggle() adiciona ela
    button.classList.toggle('laranja');
}

