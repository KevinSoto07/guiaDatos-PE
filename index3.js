// EJERCICIO 3

import readline from 'readline'

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
})

rl.question("Precio unitario del producto: ", (precio) =>{
    rl.question("Cantidad: ", (cantidad) =>{
        const total = parseFloat(precio)*parseInt(cantidad);
        console.log(`El total es: $${total}`);
        rl.close();
    })
})