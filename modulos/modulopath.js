//MODULO path: o gps do seu projeto
//Quando você quiser saber onde está, ou montar caminhos de pastas e arquivos, o módulo path é quem te ajuda.
const path = require("path");

const caminho = path.join(__dirname, "pasta", "tchola.txt");
console.log(caminho);
//require("path"): pega o módulo que entende caminhos de pastas

//__dirname: é uma mágica do Node que mostra onde você está

//path.join(...): junta os diretórios

//console.log(...): mostra o caminho montado