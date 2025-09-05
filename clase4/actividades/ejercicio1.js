const fs = require('fs');
const filePath = './perfil.json';

let perfil = {
    nombre: 'Camila Soto',
    edad: 31,
    ciudad: 'Ramos Mejía'
};

fs.writeFile(filePath, JSON.stringify(perfil,null,2), (err) => {
    if(err) {
        console.error('Error al escribir el archivo', err);
        return;
    };
    console.log('Archivo guardado correctamente.')
});