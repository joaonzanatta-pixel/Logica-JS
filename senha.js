const numero = prompt("Digite um número de um a cinco:");
const outroNumero = prompt("Digite outro número de um a cinco:");
const nome = prompt("Digite seu nome:");
console.log(numero);
console.log(outroNumero);

if (isNaN(numero) || isNaN(outroNumero)) {
    alert("Ei! Você precisa digitar números nos dois primeiros campos.");
} else {
    const senha = (numero * outroNumero) + nome.toUpperCase();
    alert("Sua senha é: " + senha);
}