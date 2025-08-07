const express= require("express");
const app= express();
app.use(express.json());

app.post("/produto", (req,res)=>{
    const {nome, preco}= req.body;

    if(!nome || !preco){
        return res.status(400).json({erro: "nome e preço obrigatórios"})
    }
    res.status(201).json({
    Mensagem:"produto registrado",
    dadosRecebidos:{nome, preco}
    })
    
})
app.listen(3000, ()=>{
        console.log("servidor rodando em http://localhost:3000");
    })