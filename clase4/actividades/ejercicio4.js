const fs = require('fs');

if(!fs.existsSync('perfil.json')) {
    const perfil = {
        nombre: 'Laura',
        edad: 35,
        ciudad: 'Londres'     
    }
        fs.writeFile('perfil.json', JSON.stringify(perfil, null, 2), (err) => {
            if(err){
                console.error('Error al escribir el nuevo perfil.', err);
            }
            console.log('Perfil creado.')
        });
} else {
    console.log('¡Tu perfil ya existe!')
}