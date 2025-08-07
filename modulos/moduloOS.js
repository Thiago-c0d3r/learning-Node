//Módulo os: O "espião do seu computador"
//Ele mostra pra gente informações sobre o sistema onde o Node está rodando.
const os = require("os");//require("os"): pega o módulo que sabe tudo do computador

console.log(os.platform());//os.platform(): mostra qual sistema operacional você usa
   // Ex: 'darwin' ou 'win32'
console.log(os.arch());//os.arch(): mostra qual tipo de computador (64 bits, etc.)       // Ex: 'x64'
console.log(os.freemem());//os.freemem(): diz quanta memória RAM está livre (em bytes)    // Ex: 8212848640 (bytes livres de memória)






