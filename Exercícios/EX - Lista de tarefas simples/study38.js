let input = document.querySelector('#text');
let lista = document.querySelector('ul');

input.addEventListener('keydown', addItem);

function addItem(event) {

    if(event.code == "Enter") {
        const newLi = document.createElement('li');
        newLi.innerText = input.value;
        lista.append(newLi);
        input.value = '';
    }
  
}