//Solicitar el nombre de una fruta y asignar un precio
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const frutas = ['manzana','banana','naranja','pera','uva'];

function precioFruta(fruta){
    let precio;

    switch (fruta.toLowerCase()) {
        case 'manzana':
            precio = 0.75;
            break;
        case 'banana':
            precio = 0.5;
            break;
        case 'naranja':
            precio = 0.8;
            break;
        case 'pera':
            precio = 0.9;
            break;
        case 'uva':
            precio = 1.2;
            break;                                                   
        default:
            precio=0;
    }
    return precio;
}

rl.question('Ingrese el nombre de una fruta:',(fruta)=>{
    const precio = precioFruta(fruta);

    if(frutas.includes(fruta.toLocaleLowerCase())){
        console.log(`El precio de la ${fruta} es $${precio.toFixed(2)}`);
    } else {
        console.log(`Lo siento, no tenemos ${fruta} disponible.`);
    }
    rl.close();
})