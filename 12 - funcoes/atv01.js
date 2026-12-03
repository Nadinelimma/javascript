
// perguntar se quer (+ - % *)
// para cada operacao um funcao
// cada funcao com dois PARAMETROS
// depois da escolha do usuario 
// perguntar dois valores
// valores que usuario perguntou passar como ARGUMENTO 

const prompt = require("prompt-sync")()


// criando as funcao
function soma(a, b) {
    return a + b
}

function sub(a, b) {
    return a - b
}


function multi(a, b) {
    return a * b
}

function div(a, b) {
    return a / b

}

// perguntando ao usuario dois valores
let valor1 = Number(prompt("primeiro valor:"))
let valor2 = Number(prompt("segundo valor:"))

console.log("=== opcoes ===")

console.log('1 - +')
console.log('2 - -')
console.log('3 - *')
console.log('4 - /')

let opcao = Number(prompt("Digite uma opcao acima"))

// condicao 
switch (opcao) {
    case 1:
        let somar = soma(valor1, valor2)
        console.log("A soma dos valores é " + somar)
        break;
    case 2:
        let subtrair = sub(valor1, valor2)
        console.log("A soma dos valores é " + subtrair)
        break;
    case 3:
        let multiplicar = multi(valor1, valor2)
        console.log("A multiplicacao dos valores é " + multiplicar)
        break;
    case 4:
        let dividir = div(valor1, valor2)
        console.log("A divisao dos valores é " + dividir)
        break;
    default:
        console.log("opcao invalida.")
        break;

}