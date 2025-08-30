const fs = require('fs');
const filePath = './tareas.json' //Archivo donde se almacenerán las tareas

function leerTareas () {
    if(!fs.existsSync(filePath)){ //Revisá si el archivo tareas.json existe.
       fs.writeFileSync(filePath, '[]', 'utf-8');//Si no existe, que devuelva un arreglo vacío [].
    } 

    let contenido = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(contenido); //Si existe, que abra el archivo, lea su contenido y lo convierta a un array de JavaScript.
};

//Función para guardar tareas
const escribirTareas = (tareas) => {
    fs.writeFileSync(filePath, JSON.stringify(tareas, null, 2)); //Recibe un array de tareas, lo convierte a JSON y lo guarda en tareas.json
}

//Agregar una tarea nueva
function agregarTarea(descripcion){
    const tareas = leerTareas(); //Leemos las tareas actuales
    tareas.push({id: tareas.length+1, descripcion}); //Agregamos la nueva tarea
    escribirTareas(tareas) //Guardamos la lista actualizada
    console.log(`Tarea agregada: ${descripcion}`);
}

function listarTareas () {
    const tareas = leerTareas(); //Leer las tareas actuales.
    console.log('Lista de tareas pendientes: ')
    tareas.forEach (tarea => {
        console.log(`${tarea.id}. ${tarea.descripcion}`)
    });
};

function eliminarTareas (idTarea) {
    let tareas = leerTareas(); //Leer las tareas actuales.
    tareas = tareas.filter(tarea => tarea.id !== idTarea);// Filtramos para eliminar la tarea por ID
    escribirTareas(tareas); // Guardamos la lista actualizada
    console.log('Tarea eliminada.');
};

agregarTarea('Hacer la cama');
listarTareas();
eliminarTareas(1);
listarTareas();