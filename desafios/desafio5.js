const express= require("express");
const app= express();

app.use(express.json());
function validarVotacao (req,res,next){
const {nome, idade}= req.body;
if (!nome || idade<16){
    return res.status(400).json({erro:"cadastro inválido"})
}next();
}
app.use(validarVotacao);

app.post("/votacao", validarVotacao, (req, res)=>{
res.status(201).json({mensagem:"Cidadão apto a votar!"});
})
app.listen(3000, ()=>{
    console.log("Servidor rodando em http://localhost:3000")
})