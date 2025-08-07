

//o POST envia os dados inseridos pelos usuários para o servidor
//exemplos:Formulário de login; Cadastro de usuário; Comentário em um blog; Dados de um cartão para comprar algo (em geral formulários)

const express= require ("express");
const app= express();

app.use(express.json());//comando para o servidor entender JSON enviado pelo cliente.

app.post("/cadastro", (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ erro: "Nome e e-mail são obrigatórios" });
  }

  res.status(201).json({
    mensagem: "Usuário cadastrado com sucesso!",
    dadosRecebidos: { nome, email }
  });//aqui é a resposta do servidor no site para o envio de dados do usuário
});



app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});// aqui é a porta onde o servidor irá rodar 





