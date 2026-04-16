/*
function* gerador1(){ // funções geradoras necessitam de *
    yield `Valor 1` // cada vez que chamar a função, verei um valor (yield) diferente
    yield `Valor 2` // yield trava o código (como o return)
    yield `Valor 3`
}

const g1 = gerador1()
console.log(g1.next()) // para executar uma função geradora preciso do método next()
console.log(g1.next().value) // para ver apenas o valor do yield
console.log(g1.next().done) // para ver apenas o done (se os termos terminaram (retorna F e T)) (FALSE)
console.log(g1.next().done) // para ver apenas o done (se os termos terminaram (retorna F e T)) (TRUE)

==========================================================
        Função geradora de números infinitos

function* gerador2(){
    let contador = 0

    while (true){
        yield contador 
        contador ++
    }
}
const g2 = gerador2()
console.log(g2.next().value)
console.log(g2.next().value)
console.log(g2.next().value)
console.log(g2.next().value) */

function* gerador3(){
    yield 0
    yield 1
    yield 2
}
function* gerador4(){
    yield* gerador3() // yield* para poder usar os yields de 'gerador3'
    yield 3
    yield 4
    yield 5
}

const g4 = gerador4() // usa os yield de gerador3, a ordem dependo do lugar que o yield* foi add
console.log(g4.next().value)
console.log(g4.next().value)
console.log(g4.next().value)
console.log(g4.next().value)
