const fs = require('fs');

const filePath = './libros.json'; // Archivo donde se almacenan los libros

// Leer libros desde el archivo
const leerLibros = () => {
  // Si el archivo no existe, lo creo con un array vacío
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]', 'utf-8');
  }

  // Leo el contenido del archivo
  const contenido = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(contenido); // Lo convierto a un array
};

// Agregar un libro
const agregarLibro = (nombre) => {
  const libros = leerLibros(); // Leo los libros existentes
  libros.push({ nombre }); // Agrego el nuevo
  fs.writeFileSync(filePath, JSON.stringify(libros, null, 2), 'utf-8'); // Guardo el array actualizado
  console.log(`📚 Libro agregado: ${nombre}`);
};

// Listar libros
const listarLibros = () => {
  const libros = leerLibros();
  console.log("📖 Lista de libros favoritos:");
  libros.forEach((libro, index) => {
    console.log(`${index + 1}. ${libro.nombre}`);
  });
};

// Ejemplos de uso
agregarLibro("Harry Potter");
agregarLibro("El Principito");
listarLibros();

