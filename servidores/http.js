//HTTP (HyperText Transfer Protocol)

const http= require("http");//usando require pra poder usar o modulo http
const servidor= http.createServer((req,res)=>/*
req= é o pedido do navegador (requisição)

res= é a resposta que o servidor vai enviar */{ 
   res.writeHead(200, {"Content-Type": "text/plain"}); //O HTTP avisa se deu certo (200 OK) ou se houve erro (404 Not Found) e o content type serve para informar qual tipo de conteúdo será respondido ao cliente
   res.end("Olá, Thiago! Você está no seu primeiro servidor Node.js");//resposta final:resposta que o cliente recebe
})
servidor.listen(3001, ()=>{
    console.log("Servidor está rodando em http://localhost:3001");//Liga o servidor na porta 3000
})
/*
Funcionamento simplificado:

    Você (cliente) faz um pedido: Digita uma URL (ex: http://localhost:3000) no navegador.

    O HTTP (atendente) leva seu pedido ao servidor: Ele envia uma requisição (request) dizendo: "Quero a página de porta 3000!".

    O servidor processa e manda a resposta: O HTTP traz de volta (response) o site em formato HTML, CSS, JS (como um garçom trazendo seu prato).

    Seu navegador exibe o resultado: Ele interpreta os dados e mostra a página.

 cliente faz um
*/