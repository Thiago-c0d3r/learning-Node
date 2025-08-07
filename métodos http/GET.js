const express= require("express");
const app= express();

app.get("/", (req,res) => {
    res.send("Página Inicial com o framework Express!");
});

app.get("/sobre", (req, res) => {
    res.send("<h1>Sobre o express</h1> <p>O Express é um framework minimalista e flexível para aplicações web com Node.js. Ele facilita lidar com: <br>Rotas <br>Requisições e respostas <br>Parâmetros de URL <br>Middleware (segurança, autenticação, logs) <br>JSON e formulários <br>APIs REST</p>");
});

app.listen(3000, () => {
    console.log("Servidor Express rodando em http://localhost:3000")
});

/*
get= cria rotas para o servidor/site na web por meio de 

rotas= o servidor roda em 
http://localhost:3000, mas vc pode criar rotas para expor conteudos diferentes, exemplo http://localhost:3000/sobre para exibir o sobre do site

send= envia a resposta do servidor as requisições do usuário em texto ou html

listen= declara a porta que o servidor vai operar
*/