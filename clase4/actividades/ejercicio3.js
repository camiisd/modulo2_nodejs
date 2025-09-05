const fs = require('fs');

fs.readFile('perfil.JSON', 'utf-8', (err, data) => {
    if (err) {
        console.error('Error al leer tu perfil.', err);
        return; 
    } else {
        const perfil = JSON.parse(data);
        
        perfil.hobby = 'Pintura';



        fs.writeFile('perfil.JSON', JSON.stringify(perfil, null, 2), (err)=>{
            if(err){
                console.error('Error al actualizar tu perfil.', err);
                return; 
            }

            console.log('Perfil actualizado correctamente.')
        })
        
    }
})