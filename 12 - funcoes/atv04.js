// atividade do banco

let saldo = 1000


function consultarSaldo() {

    console.log("Seu saldo atual é: R$" + saldo)

}

function Menu() {
    console.log("=== Banco Javascript ===")
    console.log(" 1- Consulta saldo")
    console.log(" 2 - Sacar ===")
    console.log(" 3 - Depositar")
    console.log(" 4 -  Sair" )

    let opcao = number(prompt("Digite uma opcao"))

    return opcao
}

function depositar() {
    let valor = Number(prompt("Digite o valor do deposito"))
    if (valor > 0) {
        saldo = saldo + valor
        console.log("Deposito realizado")
    } else {
        console.log("Valor invalido! Digite um valor maior que zero")
    }
}

function saque() {
    let saque = number(prompt("Digite o valor do saque: "))

    if (saque > saldo) {
        console.log("saldo insuficiente")
    } else if (saque === 0) {
        console.log("Nao pode ser 0")
    } else {
        saldo = saldo - saque
    }
}

let continuar = true 
while(continuar){
let menuBanco = menu

if(menuOpcao ===){
continuar = false
}else{
  switch(menuBanco){
    case 1: 
    consultaSaldo ()
    case 2: 
    Sacar ()
    case 3: 
    Depositar ()
    case 4: 
    Sair ()
  }  
}
}