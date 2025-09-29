let isMember = true;

let shipping = isMember ? 2 : 10;
// Se isMember for true, o valor vai ser 2
// Se for false, o valor vai ser 10

console.log(isMember ? "Você é membro" : "Você não é membro");
console.log("Frete: " + shipping);

let age = 19;

let isAdult = age >= 18 ? "Você é adulto" : "Você não é adulto";
console.log(isAdult);