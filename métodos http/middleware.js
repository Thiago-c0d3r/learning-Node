//os middlewares são funções são como controladores de qualidade que vem antes da requisição do usuário
// oq faz? Verificar se o corpo da requisição tá completo;Verificar se o usuário tá logado; Registrar logs; Tratar erros;
const express= require("express");
const app= express();

app.use(express.json());
//abaixo está o middleware de validação
function validarProduto(req, res, next) {
  const { nome, preco } = req.body;

  if (!nome || !preco) {
    return res.status(400).json({ erro: "Nome e preço são obrigatórios" });
  }//esse middleware valida se os campos foram preenchidos

  next();
}

app.use(validarProduto);//esse comando diz: "toda requisição que chegar, passe primeiro pelo middleware validarProduto"; isso é chamado de middleware global

app.post("/produto", validarProduto, (req,res)=> {
  
  res.status(201).json({
    mensagem:"Produto cadastrado com sucesso",
    dadosRecebidos: {nome, preco}
  });
});
app.listen(3000, ()=>{
  console.log("Servidor rodando em http://localhost:3000")
})

