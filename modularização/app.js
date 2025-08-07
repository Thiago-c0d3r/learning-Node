const matematica= require("./matematica"); // aqui estamos chamando o módulo que foi criado (matematica.js) para usá-lo

const resultado1 = matematica.somar(2, 3);
const resultado2 = matematica.multiplicar(4, 5);//aq nas variáveis de resultados estamos usando as funções do módulo matematica.js

console.log("Resultado da soma:", resultado1);         
console.log("Resultado da multiplicação:", resultado2); 