function funcao(){
    console.log('oi')
}

funcao(1, 2, 3) // mesmo atribuindo valores a uma função sem parâmetros ela nao deixa de funcionar

// E para onde vão os meus argumentos enviados?

function argumentos(){
    console.log(arguments) // são enviados a um object local 'arguments' onde os valores passados são armazenados (apenas com a declaração usando 'function')
}

argumentos(14, 56, 8, 22, 37)

function objeto({nome, sobrenome, idade}) { // posso fazer desestruturação dentro dos parâmetros
    console.log(nome, sobrenome, idade)
}

objeto({nome: 'Arthur', sobrenome: 'Teixeira', idade: 18})

// ========================================================
// o rest operator (...) deve sempre ser o último
function conta(operador, acumulador = 0, ...numeros){ // esse ... permite armazenar vários valores dentro do parâ numeros (tornando um array)
    for (let num of numeros){
        if (operador === '+') acumulador += num
        if (operador === '-') acumulador -= num
        if (operador === '/') acumulador /= num
        if (operador === '*') acumulador *= num
    }
    return acumulador
}

console.log(conta('/', 0, 1, 2, 3, 4))