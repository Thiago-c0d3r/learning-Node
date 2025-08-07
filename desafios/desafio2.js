const path= require("path");
const fs= require ("fs");
const os= require ("os");

const caminho= path.join(__dirname,"vírus")
console.log(caminho)

fs.writeFileSync("vírus.txt",caminho+" \n aqui tá cheio de vírus, sabemos o seu sistema operacional: "+os.platform());


