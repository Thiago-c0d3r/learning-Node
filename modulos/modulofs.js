//Pensa no Node.js como uma caixa de LEGO. Cada peça especial (que faz algo útil) é um módulo.
//Módulo fs
//Ele serve pra escrever e ler arquivos do computador.
const escreve = require("fs");

//escreve: nome que demos pra essa ferramenta 

//require("fs"): isso é tipo pedir pro Node: "Me dá o módulo de escrever coisas em arquivos!"
escreve.writeFileSync("tchola.txt", "tentando aprender node");
//escreve.writeFileSync: é o comando pra escrever num arquivo

//"tchola.txt": é o nome do arquivo que ele vai criar

//"tentando aprender node": é o que ele vai escrever dentro do arquivo

const texto = escreve.readFileSync("tchola.txt", "utf-8");
console.log(texto);
//escreve.readFileSync: é pra ler um arquivo

//"tchola.txt": é o nome do arquivo que ele vai ler

//"utf-8": é o formato do texto (como ele entende as letras)

//const texto = ...: ele guarda o conteúdo dentro da variável texto

//console.log(texto): mostra no terminal o que esta escrito no tchola.txt

escreve.unlinkSync("tchola.txt"); 
//Isso manda o Node jogar o arquivo fora (cuidado com isso!).



