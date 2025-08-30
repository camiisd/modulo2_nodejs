const fs = require('fs');
const prompt = require('prompt-sync')();

function leerSerie () {
    if (!fs.existsSync('series.json')){
        return [];
    }
    let data = fs.readFileSync('series.json', 'utf8');
    return JSON.parse(data);

    /*fs.readFile ('series.JSON', 'utf8', (err, data) => {
        if (err) {
            console.error('Error al leer el archivo', err);
            return;
        }
        console.log('Series: ', data);
    });
    Esa versión para leer el archivo es asicrónica y no funciona con este ejercicio porque el usuario completa información en el momento. 
    */ 
};


function guardarSerie(series) {
    fs.writeFileSync('series.json', JSON.stringify(series, null, 2));

    /*fs.writeFile('series.JSON', nuevaSerie, (err)=>{
        if(err) {
            console.error('Error al escribir el archivo', err);
            return;
        };*/
    
    console.log('Archivo guardado correctamente.');
    
};



function registrarSerie() {
    let nombre = prompt('Ingrese el nombre de la serie: ').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    let temporadas = parseInt(prompt('Ingrese la cantidad de temporadas: '));

    let nuevaSerie = {
    nombre: nombre,
    temporadas: temporadas
    };

    let series = leerSerie();

    series.push(nuevaSerie);

    guardarSerie(series);

};

registrarSerie();

function listarSeries(){
    // Paso 1: Leer las series guardadas
    let series = leerSerie();
    
    // Paso 2: Revisar si hay series
    if (series.length === 0) {
        console.log('No hay series registradas.');
        return;
    }

    // Paso 3: Recorrer el array y mostrar cada serie
    series.forEach((serie, index) => {
        console.log(`${index + 1}. Nombre: ${serie.nombre}, Temporadas: ${serie.temporadas}`);
    });
};

function actualizarTemporadas() {
    let series = leerSerie(); // Traemos todas las series

    if (series.length === 0) {
        console.log('No hay series registradas.');
        return;
    }

    // Mostramos las series para que el usuario elija
    series.forEach((serie, i) => {
        console.log(`${i + 1}. ${serie.nombre} - Temporadas: ${serie.temporadas}`);
    });

    // Pedimos el número de la serie a actualizar
    let opcion = parseInt(prompt('Ingrese el número de la serie que desea actualizar: '));
    
    if (opcion < 1 || opcion > series.length) {
        console.log('Opción inválida.');
        return;
    }

    // Pedimos la nueva cantidad de temporadas
    let nuevasTemporadas = parseInt(prompt('Ingrese la nueva cantidad de temporadas: '));
    
    // Actualizamos
    series[opcion - 1].temporadas = nuevasTemporadas;

    // Guardamos cambios
    guardarSerie(series);

    console.log('Temporadas actualizadas correctamente.');
};

actualizarTemporadas()

