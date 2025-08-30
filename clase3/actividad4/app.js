const fs = require('fs');
const filePath = './inventario.json'//Archivo donde se almacenan los productos.

function leerProductos(){
    if(!fs.existsSync(filePath)) {//Si no existe el archivo
        fs.writeFileSync(filePath, '[]', 'utf-8');//Se crea uno con un array vacío
    };

    let contenido = fs.readFileSync(filePath, 'utf-8');//Si el archivo existe...
    return JSON.parse(contenido)//Su contenido se lee en formato js
};

const escribirProductos = (productos) => {//Agregar elementos al archivo JSON
    fs.writeFileSync(filePath, JSON.stringify(productos, null, 2))
}

function agregarProductos (nombreProducto, cantidad) {
    const productos = leerProductos();//Vemos todos los productos
    productos.push({id: productos.length+1, nombre: nombreProducto, cantidad: parseInt(cantidad)});//Agregamos el nuevo producto
    escribirProductos (productos);//Guardamos el arreglo actualizado.
};

function listarProductos () {
    const productos = leerProductos();//Vemos todos los productos
    console.log('Lista de productos disponibles: ')
    productos.forEach(producto => {
    console.log(`${producto.id}. ${producto.nombre} - ${producto.cantidad} unidades`);
    });
};

function actualizarProductos (idProducto, nuevaCantidad) {
    const productos = leerProductos();//Vemos todos los productos
    const producto = productos.find(producto => producto.id === idProducto); //buscamos el id del producto
    if (producto) {
        producto.cantidad = parseInt(nuevaCantidad); //actualizamos el valor de la cantidad
        escribirProductos(productos) //guardamos nueva lista
        console.log(`Producto actualizado: ${producto.nombre}, nueva cantidad: ${producto.cantidad}`);
    } else {
        console.log('Producto no encontrado.');
    }
    }

// Ejemplo de uso de las funciones
agregarProductos('Pomelos', 45);
listarProductos();
actualizarProductos(1, 30);
listarProductos();