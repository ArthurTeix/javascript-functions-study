// em funções construtoras, o this se refere ao objeto que está sendo criado
// o nome da função construtora deve começar com letra maiúscula
function Pessoa(nome, sobrenome) {
    this.nome = nome;
    this.sobrenome = sobrenome;

    this.fala = () => {
        console.log(`Eu ${this.nome} estou falando`)
    }
}

// o operador new cria um novo objeto vazio, faz com que o this da função construtora aponte para esse objeto e retorna o objeto criado
// sempre devo usar new em funções construtoras
const p1 = new Pessoa('Arthur', 'Teixeira');
const p2 = new Pessoa('Miguel', 'Lima')

p1.fala()
p2.fala()