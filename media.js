const nomeAluno1 = "Anna";
const nomeAluno2 = "Joao";

const notaProvaAluno1 = Math.random() * 10;
const notaProvaAluno2 = Math.random() * 10;
const notaTrabalhoAluno1 = Math.random() * 10;
const notaTrabalhoAluno2 = Math.random() * 10;

const mediaAluno1 = ((notaProvaAluno1*(100)) + notaTrabalhoAluno1) / 2;
const mediaAluno2 = (notaProvaAluno2 + notaTrabalhoAluno2) / 2;

console.log("A media da aluna " + nomeAluno1 + " e: " + parseInt(mediaAluno1));
console.log("A media do aluno " + nomeAluno2 + " e: " + parseInt(mediaAluno2));

