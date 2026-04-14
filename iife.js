// IIFE: immediately invoked function expression

// (function(){ // funções inicializadas automaticamente
//     const nome = 'oi'
//     console.log(nome)
// })()

// Posso passar parâmetros
(function(idade, peso, altura){
    const sobrenome = 'Teixeira'
    const criaNome = (nome) => nome + ' ' + sobrenome
    const falaNome = () => console.log(criaNome('Arthur'))
    falaNome()

    console.log(idade, peso, altura)
//os parametros vem aqui
})(18, 70, 1.70)

