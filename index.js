// EJERCICIO 1
import readline from 'readline'

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
})

let notas = [];

rl.question("Ingrese la primer nota: ", (n1) =>{
    notas.push(parseFloat(n1));

    rl.question("Ingrese la primer nota: ", (n2) =>{
    notas.push(parseFloat(n2));

    rl.question("Ingrese la primer nota: ", (n3) =>{
    notas.push(parseFloat(n3));

    const promedio = (notas[0]+notas[1]+notas[2])/3;
    console.log(`El promedio de notas es : ${promedio}`);
    rl.close();
    
})
})
})

// EJERCICIO 2

rl.question("Ingrese la cantidad de kilómetros: ", (km) =>{
    const millas = parseFloat(km) * 0.621371;
    console.log(`En millas son: ${millas}`);
    rl.close();
    
})

// EJERCICIO 3

rl.question("Precio unitario del producto: ", (precio) =>{
    rl.question("Cantidad: ", (cantidad) =>{
        const total = parseFloat(precio)*parseInt(cantidad);
        console.log(`El total es: $${total}`);
        rl.close();
    })
})