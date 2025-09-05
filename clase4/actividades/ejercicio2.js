const fs = require('fs');
const filePath = './perfil.json';

fs.readFile(filePath, 'utf-8', (err, data) => {
    if(err) {
        console.error('Error al leer el perfil.', err)
        return;
    }
    console.log('¡Perfil encontrado! ', JSON.parse(data))
})

