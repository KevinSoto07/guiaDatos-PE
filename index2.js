// EJERCICIO 2

import readline from 'readline'

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
})

rl.question("Ingrese la cantidad de kilómetros: ", (km) =>{
    const millas = parseFloat(km) * 0.621371;
    console.log(`En millas son: ${millas}`);
    rl.close();
    
})
