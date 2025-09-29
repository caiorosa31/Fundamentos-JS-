function apertou() {
    console.log("Apertou");
}

function segurou() {
    console.log("segurou");
}

function soltou(event) {
    // .key pega as teclas de forma mais geral
    //console.log(event.key)
    // .code pega as teclas de forma mais detalhada
    //console.log(event.code);
    console.log('Tecla apertada: ' + event.code);
    console.log('Shift? ' + event.shiftKey);
    console.log('CTRL? ' + event.ctrlKey);
    console.log('ALT? ' + event.altKey);
    console.log('-------')
}


// document.addEventListener('keyup', soltou);
// document.addEventListener('keydown', apertou);
// document.addEventListener('keypress', segurou);

const input = document.querySelector('input');
input.addEventListener('keyup', soltou)
