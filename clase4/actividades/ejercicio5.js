const fs = require('fs');

if(fs.existsSync('perfil.json')){
    fs.unlink('perfil.json', (err) =>{
        if(err){
            console.error('Error al eliminar el perfil.', err) 
            return; 
        }
        console.log('Perfil eliminado correctamente.')
    })
} else {
    console.log('El perfil no existe.')
}
