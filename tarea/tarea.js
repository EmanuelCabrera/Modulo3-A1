const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

const file1Path = path.join(__dirname, 'inputs', 'input1.txt');
const file2Path = path.join(__dirname, 'inputs', 'input2.txt');
const file3Path = path.join(__dirname, 'inputs', 'input3.txt');

// ==========================================
// EJERCICIO 1: Callbacks
// ==========================================
// Objetivo: Leer los 3 archivos secuencialmente usando callbacks (fs.readFile)
// y mostrar en consola el texto concatenado de los 3 archivos.
// Pista: Cuidado con el "Callback Hell".

function leerArchivosCallback() {
    console.log('--- Iniciando Callbacks ---');
    fs.readFile(file1Path, 'utf8', (err, data1) => {
        if (err) {
            console.error(err);
            return;
        }
        fs.readFile(file2Path, 'utf8', (err, data2) => {
            if (err) {
                console.error(err);
                return;
            }
            fs.readFile(file3Path, 'utf8', (err, data3) => {
                if (err) {
                    console.error(err);
                    return;
                }
                console.log(data1 + data2 + data3);
                console.log('--- Fin de Callbacks ---');
            });
        });
    });
}

// ==========================================
// EJERCICIO 2: Promises
// ==========================================
// Objetivo: Realizar la misma tarea (leer los 3 archivos y concatenar)
// pero usando fsPromises.readFile y .then() .catch()

function leerArchivosPromesas() {
    console.log('--- Iniciando Promesas ---');
    // Tu código aquí:
    fsPromises.readFile(file1Path, 'utf8')
    .then(data1 => {
        fsPromises.readFile(file2Path, 'utf8')
        .then(data2 => {
            fsPromises.readFile(file3Path, 'utf8')
            .then(data3 => {
                console.log(data1 + data2 + data3);
                console.log('--- Fin de Promesas ---');
            })
            .catch(err => {
                console.error(err);
            });
        })
        .catch(err => {
            console.error(err);
        });
    })
    .catch(err => {
        console.error(err);
    });

}

// ==========================================
// EJERCICIO 3: Async/Await
// ==========================================
// Objetivo: Realizar la misma tarea usando async/await.
// Recuerda manejar los errores con try/catch.

async function leerArchivosAsync() {
    console.log('--- Iniciando Async/Await ---');
    // Tu código aquí:
    try{
        let data1 = await fsPromises.readFile(file1Path, 'utf8');
        let data2 = await fsPromises.readFile(file2Path, 'utf8');
        let data3 = await fsPromises.readFile(file3Path, 'utf8');
        console.log(data1 + data2 + data3);
    }
    catch(err){
        console.log(err)
    }
    finally{
        console.log('--- Fin de Async/Await ---');
    }
}

// ==========================================
// EJERCICIO 4: Promise.all (Opcional/Avanzado)
// ==========================================
// Objetivo: Leer los 3 archivos "en paralelo" y mostrar el resultado concatenado
// cuando todos hayan terminado.

async function leerArchivosParalelo() {
    console.log('--- Iniciando Promise.all ---');
    // Tu código aquí:
    let promise1 = fsPromises.readFile(file1Path, 'utf8');
    let promise2 = fsPromises.readFile(file2Path, 'utf8');
    let promise3 = fsPromises.readFile(file3Path, 'utf8');
    Promise.all([promise1, promise2, promise3])
    .then(data => {
        const [data1, data2, data3] = data;
        console.log(data1 + data2 + data3);
        console.log('--- Fin de Promise.all ---');
    })
    .catch(err => {
        console.error(err);
    });
}

// Descomenta la función que quieras probar:
// leerArchivosCallback();
// leerArchivosPromesas();
leerArchivosAsync();
// leerArchivosParalelo();
