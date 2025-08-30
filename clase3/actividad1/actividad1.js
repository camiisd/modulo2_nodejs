const fs = require('fs');

const filePath = './libros.json'; //Archivo donde se almacenan los libros.

const leerLibros = () => {
//Verificar si un archivo existe
if (!fs.existsSync(filePath)) {
  console.log("No existe archivo.");
  //Crear archivo JSON
  fs.writefile(filePath, '[] ', (err) => {
    if(err) {
        console.log('Error al escribir el archivo. ', err);
        return;
    }
    console.log('Archivo guardado correctamente.')

    const contenido = fs.readFileSync(filePath, 'utf-8'); //Leer archivo
    return JSON.parse(contenido); //convertimos el contenido a un arreglo de libros
  });
};
}
