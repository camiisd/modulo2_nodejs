const fs = require('fs');
const filePath = './diarioPersonal.JSON';

const leerDiario = () => {
    if(!fs.existsSync(filePath)){
        fs.writeFileSync(filePath, '[]', 'utf-8');
    };

    const contenido = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(contenido);
};

const escribirDiario = (entradas) => {
    fs.writeFileSync(filePath, JSON.stringify(entradas, null, 2))
};

const agregarEntrada = (fechaEntrada, textoEntrada) =>{
    const entradas = leerDiario();
    entradas.push({id: entradas.length+1, fecha: fechaEntrada, texto: textoEntrada})
    escribirDiario(entradas)
};

const listarEntradas = () => {
    const entradas = leerDiario();
    console.log('Entradas anteriores: ');
    entradas.forEach(entrada => {
        console.log(`Id: ${entrada.id} Fecha: ${entrada.fecha} - Texto: ${entrada.texto}`)
    });
};

const eliminarEntrada = (idEntrada) => {
    const entradas = leerDiario();
    const nuevasEntradas = entradas.filter(entrada => entrada.id !== idEntrada);
    escribirDiario(nuevasEntradas);
}

agregarEntrada('1/09', 'Practicando node.js');
listarEntradas();
eliminarEntrada(1);
listarEntradas();