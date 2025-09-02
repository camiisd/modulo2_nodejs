const fs = require('fs');
const filePath = './contactos.json';

function leerContactos () {
    if(!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, '[]', 'utf-8');
    };

    const contenido = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(contenido);
};

function escribirContactos (contactos) {
    fs.writeFileSync(filePath, JSON.stringify(contactos, null, 2))
};

function agregarContacto(nombreContacto, telefonoContacto, correoContacto){
    const contactos = leerContactos();
    contactos.push({id: contactos.length+1, nombre: nombreContacto, telefono: telefonoContacto, correo: correoContacto })
    escribirContactos(contactos);
};

function listarContactos(){
    const contactos = leerContactos();
    console.log('Contactos agendados: ')
    contactos.forEach(contacto => {
        console.log(`${contacto.id}. ${contacto.nombre} - Teléfono: ${contacto.telefono}, Correo: ${contacto.correo}`)
    } )
};

function eliminarContacto(idContacto) {
    let contactos = leerContactos();
    contactos = contactos.filter(contacto => contacto.id !== idContacto);
    escribirContactos(contactos);
}

agregarContacto('Camila Soto', 1161283878, 'liccamilasoto@gmail.com');
listarContactos();
eliminarContacto(1);
listarContactos();