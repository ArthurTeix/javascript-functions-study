function rand(min = 1000, max = 2000) {
  const num = Math.random() * (max - min) +
    min;
  return Math.floor(num);
}

// callback é uma função passada como argumento para outra função, que será executada depois que a primeira função terminar sua execução. É uma forma de garantir que uma função seja executada somente após a conclusão de outra função, evitando problemas de sincronização e permitindo a execução de código assíncrono.
function f1(callback) {
  setTimeout(function() {
    console.log('f1');
    if (callback) callback();
  }, rand());
}

function f2(callback) {
  setTimeout(function() {
    console.log('f2');
    if (callback) callback();
  }, rand());
}

function f3(callback) {
  setTimeout(function() {
    console.log('f3');
    if (callback) callback();
  }, rand());
}


// nesse exemplo, as funções f1, f2 e f3 são chamadas em sequência, onde cada função chama a próxima função como um callback. Isso garante que as funções sejam executadas na ordem correta, mesmo que cada função tenha um tempo de execução diferente devido ao uso do setTimeout com tempos aleatórios.
f1(f1Callback);

function f1Callback() {
  f2(f2Callback);
}

function f2Callback() {
  f3(f3Callback);
}

function f3Callback() {
  console.log('Olá mundo!');
}
