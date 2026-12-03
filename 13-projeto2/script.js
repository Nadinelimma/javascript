// array dos produtos 
const produtos = [
    {
        id: 1,
        nome: 'Hamburguer',
        preco: 25.00,
        imagem: "🍔"
    },
    {
        id: 2,
        nome: 'Pizza',
        preco: 40.00,
        imagem: '🍕'
    },
    {
        id: 3,
        nome: "Batata Frita",
        preco: 12.00,
        imagem: "🍟"
    },
    {
        id: 4,
        nome: "refrigerante",
        preco: 8.00,
        imagem: '🥤'
    }
]

// criando o array de carrinho 
let carrinho = []

// mostrar produtos
function mostrarProdutos() {
    //  selecionando a lista do html
    let lista = document.querySelector('#lista-produtos')

    for (let i = 0; i < produtos.length; i++) {
        lista.innerHTML += `
            <div class='produto'>
                <div class="imagem">${produtos[i].imagem}</div>
                <h3>${produtos[i].nome}</h3>
                <p>R$ ${produtos[i].preco.toFixed(2).replace('.', ',')}</p>
                <button id="${produtos[i].id}">
                    Adicionar ao carrinho
                </button>
            </div>
        `
    }

    // adicionar evento de clique nos botoes 
    for (let i = 0; i < produtos.length; i++) {
        let botao = document.getElementById(produtos[i].id)
        botao.addEventListener('click', function () {
            // adicionando todo objeto (produto)
            adicionarCarrinho(produtos[i].id)
        })
    }

}

function adicionarCarrinho(id) {
    for (let i = 0; i < produtos.length; i++) {
        // condicao 
        if (produtos[i].id === id) {
            carrinho.push(produtos[i])
        }
    }
    mostrarCarrinho()
}

// funcao para mostrar no carrinho 
function mostrarCarrinho() {
    const lista = document.querySelector('#lista-carrinho')
    let somaTotalCarrinho = 0

    lista.innerHTML = ''
    for (let i = 0; i < carrinho.length; i++) {
        lista.innerHTML += `
            <div class="item-carrinho">
                <p>${carrinho[i].imagem} ${carrinho[i].nome}</p>
                <strong>
                    R$ ${carrinho[i].preco.toFixed(2).replace(".", ",")}
                </strong>
            </div>
        `
        somaTotalCarrinho += carrinho[i].preco
    }
    // verificar se tem algo no carrinho
    if (carrinho.length === 0) {
        lista.innerHTML = "<p class= 'vazio'> Seu carrinho esta vazio</p>"
    }

    let quantidade = document.querySelector('#quantidade')
    let total = document.querySelector('#total')

    // atualiza a quantidade
    quantidade.textContent = carrinho.length
    total.textContent = "R$" + somaTotalCarrinho.toFixed(2).replace('.', ',')
}

const botaoFinalizarPedido = document.querySelector("#finalizar")

botaoFinalizarPedido.addEventListener("click", function(){
    // verificação 
    if(carrinho.length === 0){
    alert("A dicione algum produto ao carrinho")
    }else {
     alert("Pedido realizado com sucesso!")
     carrinho = []  
     mostrarCarrinho () 
    }

    
})



// chamar a funcao pra mostrar os produtos 
mostrarProdutos()
mostrarCarrinho()

