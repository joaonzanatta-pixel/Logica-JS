// declaração da média de aprovação
const mediaAprovacao = 6;
// gerar notas joao

const nome = "João";
const notaProvaJoao = Math.random() * 10;
const notaSegundaProvaJoao = Math.random() * 10;
const notaTrabalhoJoao = Math.random() * 10;
const notaParticipacaoJoao = Math.random() * 10;

const media = (notaProvaJoao + notaSegundaProvaJoao + notaTrabalhoJoao + notaParticipacaoJoao) / 4;
console.log ("Olá, sou o " + nome + " e minha média é " + parseInt(media) + "."); 

const aprovado = media >= mediaAprovacao;

if (aprovado) {
    console.log(`Parabéns, ${nome}! Você foi aprovado.`);
} else {
    console.log(`Infelizmente ${nome}, você não foi aprovado.`);
}

// gerar notas maria

const segundoAluno = "Maria";
const notaProvaMaria = Math.random() * 10;
const notaSegundaProvaMaria = Math.random() * 10;
const notaTrabalhoMaria = Math.random() * 10;
const notaParticipacaoMaria = Math.random() * 10;

const mediaMaria = (notaProvaMaria + notaSegundaProvaMaria + notaTrabalhoMaria + notaParticipacaoMaria) / 4;
console.log ("Olá, sou a " + segundoAluno + " e minha média é " + parseInt(mediaMaria) + ".");


if (aprovado) {
    console.log(`Parabéns, ${segundoAluno}! Você foi aprovado.`);
} else {
    console.log(`Infelizmente ${segundoAluno}, você não foi aprovado.`);
}
