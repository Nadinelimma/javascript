function superSomador(inicio, fim) {
    let soma = 0

    for (let i = inicio; i <= fim; i++) {
        soma += i
    }
    
    return soma;
}

console.log(superSomador(1, 6));
console.log(superSomador(15, 19));
console.log(superSomador(10, 15));

