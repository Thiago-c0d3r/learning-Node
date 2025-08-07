const temperatura = (celsius) =>{
    return celsius*1.8+32;
}
const distancia = (km) =>{
    return km*0.6214;
}
module.exports={
    temperatura,
    distancia
};