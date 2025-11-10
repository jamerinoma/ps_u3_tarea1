import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const contra = 'Ab@123';
let mensaje;

rl.question('Ingrese la contraseña: ', (pass) =>{
    if(pass === contra){
        mensaje = 'Contrasena correcta';
    } else {
        mensaje = 'Contrasena incorrecta';
    }
    console.log(`${mensaje}`);
    rl.close();
})