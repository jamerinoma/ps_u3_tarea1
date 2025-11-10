//Solicitar al usuario que ingrese un numero del 1 al 3
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Ingrese un numero del 1 al 3: ',(num) =>{
    let numero = Number(num);

    switch (numero) {
        case 1:
            console.log('Has elegido el numero 1');
            break;
        case 2:
            console.log('Has elegido el numero 2');
            break;
        case 3:
            console.log('Has elegido el numero 3');
            break;                
        default:
            console.log('Numero invalido. Por favor ingrese un numero del 1 al 3');
    }
    rl.close();
})