const pc=require("os")
const fs= require("fs")
const log= fs.writeFileSync("log.txt","thigas, 17/06 11:40 "+ pc.platform() +" "+ pc.freemem())

