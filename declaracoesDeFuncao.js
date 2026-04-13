// Declaração de função (Function Hoisting)
falaOi() // posso usar uma função já criada acima da sua cração, pois ela vai ao hoisting
function falaOi(){
    console.log('oi')
}

// First-class objects (Objetos de primeira classe)
// Function expression (Funções dentro de variáveis)
const souUmDado = function(){
    console.log('Sou um dado')
}
souUmDado()

// Arrow function
const funcaoArrow = () => {
    console.log('Sou uma arrow function')
}
funcaoArrow()
