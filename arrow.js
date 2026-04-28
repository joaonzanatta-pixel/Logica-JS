
function nomeUser(nome) {
    console.log(`Olá, ${nome}!`);
}



function idade(nome, a){

    if (a <18) {

    console.log(`Olá ${nome}, você é menor de idade.`);
    } else {

        console.log(`Olá ${nome}, você é maior de idade.`);
    }
}

const nome = "João";
nomeUser(nome);

idade(nome, 27);
