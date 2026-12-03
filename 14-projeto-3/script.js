let botao = document.querySelector("#btnAnalisar")
let resultado = document.querySelector("#resultado")

// funcao
function analisarNumeros () {
    // pegando todos os campos
    const numeros = document.querySelectorAll('.numero')
    let pares = 0
    let impares = 0


    let listaPares = ''
    let listaImpares = ''

    for(let i = 0; i < numeros.length; i++){
        // converter os numeros dos campos
        let valor = Number(numeros[i].value)

        if(numeros[i].value === ''){
            resultado.innerHTML = "Preencha todos os numeros!"
            return
        }

        // verifico se é par
        if(valor % 2 === 0){
            pares++
            listaPares += valor + " "
        }else {
            impares++
            listaImpares += valor + " "
        }

        //mostrando o resuldos final 
        resultado.innerHTML = `
        <h3>Resultado da Analise </h3>

        <p class="par">Numeros pares: ${listaPares} </p>

        <p class="impar">Numeros Impares: ${listaImpares}</p>

        <p>Total de pares: ${pares}</p>
        <p>Total de impares: ${impares}</p>

    `

    } 


}

botao.addEventListener('click', analisarNumeros) 
