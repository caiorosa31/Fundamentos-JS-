/*
Crie uma função que valide usuário e senha.
Usuário correto: Pedro
Senha correta: 123
*/

function validacao(usuario, senha) {
    if(usuario === "Caio" && senha == 12345) {
        return true;
    } else return false;
}

let usuario = "Caio"
let senha = "12345"
let validado = validacao(usuario, senha) ? "Usuario e senha estão corretos" : "Usuario ou senha inválidos";
console.log(validado)