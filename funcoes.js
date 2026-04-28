//Função é um bloco de código que pode ser reutilizado, ela pode receber parâmetros e retornar um valor. As funções são definidas com a palavra-chave function, seguida do nome da função, parênteses e chaves. Dentro das chaves, o código da função é escrito. As funções podem ser chamadas para executar o código dentro delas.



function escrever(texto) {

    console.log(texto);
}

escrever("Olá, mundo!"); // Chama a função escrever e passa o argumento "Olá, mundo!" para ela. O resultado será que "Olá, mundo!" será impresso no console.

escrever("Bem-vindo ao JavaScript! Vamos ver diferentes operações utilizando funções.   "); // Chama a função escrever e passa o argumento "Bem-vindo ao JavaScript!" para ela. O resultado será que "Bem-vindo ao JavaScript!" será impresso no console.

function soma(a,b) {

    return a + b;
}

function subtracao(a,b) {

    return a - b;
}

function multiplicacao(a,b) {

    return a * b;
}

function divisao(a,b) {

    return a / b;
}

function potencia(a,b) {

    return a ** b;
}

function raizQuadrada(a) {    

    return Math.sqrt(a);
}

function raizB(b) {
    return Math.sqrt(b);
}

escrever(soma(5, 3)); // Chama a função soma com os argumentos 5 e 3, e imprime o resultado (8) no console.

escrever(subtracao(10, 4)); // Chama a função subtracao com os argumentos 10 e 4, e imprime o resultado (6) no console. 

escrever(multiplicacao(6, 7)); // Chama a função multiplicacao com os argumentos 6 e 7, e imprime o resultado (42) no console.

escrever(divisao(20, 5)); // Chama a função divisao com os argumentos 20 e 5, e imprime o resultado (4) no console.

escrever(potencia(2, 3)); // Chama a função potencia com os argumentos 2 e 3, e imprime o resultado (8) no console.

escrever(raizQuadrada(16)); // Chama a função raizQuadrada com o argumento 16, e imprime o resultado (4) no console.

escrever(raizB(25)); // Chama a função raizB com o argumento 25, e imprime o resultado (5) no console.

escrever("--------------------------------------------------------------------------")

const estudanteReprovou = function(nota, faltas) {

    if (nota < 6 || faltas > 10) {

        escrever("O estudante foi reprovado.");

    } else {

        escrever("O estudante foi aprovado.");
    }
}
estudanteReprovou(5, 12);

estudanteReprovou(7, 8); 

//holsting é um comportamento do JavaScript onde as declarações de variáveis e funções são movidas para o topo do escopo antes da execução do código. Isso significa que você pode usar uma função ou variável antes de declará-la no código, e o JavaScript ainda reconhecerá a função ou variável devido ao hoisting. No entanto, é importante notar que apenas as declarações são movidas para o topo, não as atribuições. Portanto, se você tentar acessar uma variável antes de atribuir um valor a ela, ela retornará undefined.