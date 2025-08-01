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
