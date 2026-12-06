import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';

import { GestorTareas } from '../src/gestorTareas.js';
import { RepositorioJSON } from '../src/repositorioJSON.js';

const CANTIDAD_TAREAS = 100;
const REPETICIONES = 30;
const CALENTAMIENTO = 5;
const LIMITE_MS = 100;

const directorioTemporal = fs.mkdtempSync(
    path.join(os.tmpdir(), 'rendimiento-tareas-')
);

const rutaArchivo = path.join(
    directorioTemporal,
    'tareas.json'
);

try {

    console.log('========================================');
    console.log('PRUEBA DE RENDIMIENTO - CP-33');
    console.log('========================================');

    console.log(`Fecha: ${new Date().toISOString()}`);
    console.log(`Node.js: ${process.version}`);
    console.log(`Sistema operativo: ${os.platform()}`);
    console.log(`Arquitectura: ${os.arch()}`);
    console.log(`Procesador: ${os.cpus()[0]?.model}`);
    console.log(`Procesadores logicos: ${os.cpus().length}`);

    console.log(
        `Memoria RAM: ${(os.totalmem() / 1024 ** 3).toFixed(2)} GB`
    );

    const repositorio = new RepositorioJSON(
        rutaArchivo
    );

    const gestor = new GestorTareas(
        repositorio
    );

    // Preparar los datos de prueba.

    for (let i = 1; i <= CANTIDAD_TAREAS; i++) {

        gestor.crearTarea(
            `Tarea ${i}`,
            `Descripcion de la tarea ${i}`
        );

    }

    const tareasIniciales = gestor.consultarTareas();

    if (tareasIniciales.length !== CANTIDAD_TAREAS) {

        throw new Error(
            'La cantidad inicial de tareas no es correcta'
        );

    }

    const contenidoAnterior = fs.readFileSync(
        rutaArchivo,
        'utf8'
    );

    console.log('\nCONFIGURACION DE LA PRUEBA');

    console.log(`Tareas almacenadas: ${CANTIDAD_TAREAS}`);
    console.log(`Repeticiones: ${REPETICIONES}`);
    console.log(`Consultas de calentamiento: ${CALENTAMIENTO}`);
    console.log(`Limite de aceptacion: ${LIMITE_MS} ms`);

    // Calentamiento previo a las mediciones.

    for (let i = 0; i < CALENTAMIENTO; i++) {

        gestor.consultarTareas();

    }

    const tiempos = [];

    console.log('\nRESULTADOS INDIVIDUALES');

    // Medir exclusivamente la operacion de consulta.

    for (let i = 1; i <= REPETICIONES; i++) {

        const inicio = performance.now();

        const tareas = gestor.consultarTareas();

        const fin = performance.now();

        const duracion = fin - inicio;

        if (tareas.length !== CANTIDAD_TAREAS) {

            throw new Error(
                `Cantidad incorrecta en la repeticion ${i}`
            );

        }

        tiempos.push(duracion);

        console.log(
            `Repeticion ${String(i).padStart(2, '0')}: ` +
            `${duracion.toFixed(6)} ms`
        );

    }

    // Calcular las metricas.

    const minimo = Math.min(...tiempos);

    const maximo = Math.max(...tiempos);

    const promedio = tiempos.reduce(
        (acumulado, tiempo) => acumulado + tiempo,
        0
    ) / tiempos.length;

    const ordenados = [...tiempos].sort(
        (a, b) => a - b
    );

    const mitad = Math.floor(
        ordenados.length / 2
    );

    const mediana = ordenados.length % 2 === 0
        ? (ordenados[mitad - 1] + ordenados[mitad]) / 2
        : ordenados[mitad];

    const varianza = tiempos.reduce(
        (acumulado, tiempo) =>
            acumulado + (tiempo - promedio) ** 2,
        0
    ) / tiempos.length;

    const desviacionEstandar = Math.sqrt(
        varianza
    );

    // Verificar que las consultas no alteraron los datos.

    const contenidoPosterior = fs.readFileSync(
        rutaArchivo,
        'utf8'
    );

    const integridadConservada =
        contenidoAnterior === contenidoPosterior;

    const aprobado =
        promedio < LIMITE_MS &&
        integridadConservada &&
        tiempos.length === REPETICIONES;

    console.log('\n========================================');
    console.log('RESUMEN DE RESULTADOS');
    console.log('========================================');

    console.log(`Tareas consultadas: ${CANTIDAD_TAREAS}`);
    console.log(`Mediciones realizadas: ${tiempos.length}`);

    console.log(`Tiempo minimo: ${minimo.toFixed(6)} ms`);
    console.log(`Tiempo maximo: ${maximo.toFixed(6)} ms`);
    console.log(`Tiempo promedio: ${promedio.toFixed(6)} ms`);
    console.log(`Mediana: ${mediana.toFixed(6)} ms`);

    console.log(
        `Desviacion estandar: ${desviacionEstandar.toFixed(6)} ms`
    );

    console.log(
        `Integridad de datos: ${integridadConservada
            ? 'CONSERVADA'
            : 'ALTERADA'}`
    );

    console.log(
        `Criterio de aceptacion: promedio inferior a ${LIMITE_MS} ms`
    );

    console.log(
        `Resultado CP-33: ${aprobado
            ? 'APROBADO'
            : 'NO APROBADO'}`
    );

    console.log('========================================');

    if (!aprobado) {

        process.exitCode = 1;

    }

} catch (error) {

    console.error(
        `Error durante la prueba de rendimiento: ${error.message}`
    );

    process.exitCode = 1;

} finally {

    fs.rmSync(
        directorioTemporal,
        {
            recursive: true,
            force: true
        }
    );

    console.log('Directorio temporal eliminado.');

}