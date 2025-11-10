import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let des;
function descuento(compra){

    if(compra >= 100){
        des=0.10;
    } else if(compra >= 50 && compra <= 99){
        des=0.05;
    } else {
        des=0;
    }

    const total = compra - (compra * des);
    return total;
}

rl.question('Ingrese el precio de la compra: ',(precio)=>{
    let compra = Number(precio);
    const TotalPagar=descuento(compra);
    console.log(`El total a pagar con descuento es: $${TotalPagar.toFixed(2)}`);
    rl.close();
})