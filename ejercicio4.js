import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const nombres=['Ana','Luis','Carlos','Marta','Sofia'];

function existe(nombre){
    if(nombres.includes(nombre)){
        return`${nombre} existe en el arreglo.`;
    } else {
        return`${nombre} no existe en el arreglo.`;
    }
}

rl.question('Ingrese un nombre para verificar si existe en el arreglo: ',(nombre)=>{
    const resultado = existe(nombre);
    console.log(resultado);
    rl.close();
})