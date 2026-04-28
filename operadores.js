const notaPrimeiroBimestre = Math.random() * 10; // Gerando uma nota aleatória entre 0 e 10
const notaSegundoBimestre = Math.random() * 10; // Gerando uma nota aleatória entre 0 e 10
const notaTerceiroBimestre = Math.random() * 10; // Gerando uma nota aleatória entre 0 e 10
const notaQuartoBimestre = Math.random() * 10; // Gerando uma nota aleatória entre 0 e 10

let mediaAnual = (notaPrimeiroBimestre + notaSegundoBimestre + notaTerceiroBimestre + notaQuartoBimestre) / 4;


if (notaPrimeiroBimestre > 5 && notaSegundoBimestre > 5 && notaTerceiroBimestre > 5 && notaQuartoBimestre > 5) { 
    mediaAnual++;} 

if (mediaAnual >= 10) {
    console.log(`Parabéns! A sua média anual é ${mediaAnual.toFixed(2)}. Você é um aluno excelente!`);}

if (mediaAnual >= 7 && mediaAnual <= 9.99) {

    console.log(`A sua média anual é ${mediaAnual.toFixed(2)}. Você passou de ano!`);

} else if (mediaAnual < 7) {
    console.log(`A sua média anual é ${mediaAnual.toFixed(2)}. Infelizmente, você não passou de ano.`); }