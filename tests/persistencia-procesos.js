
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const raizProyecto = fileURLToPath(
    new URL('../', import.meta.url)
);

const directorioTemporal = fs.mkdtempSync(
    path.join(os.tmpdir(), 'auditoria-persistencia-')
);

const rutaArchivo = path.join(
    directorioTemporal,
    'tareas.json'
);

const rutaOriginal = path.join(
    raizProyecto,
    'data',
    'tareas.json'
);

const contenidoOriginal = fs.readFileSync(
    rutaOriginal,
    'utf8'
);

function ejecutarProceso(codigo) {
    return execFileSync(
        process.execPath,
        ['--input-type=module', '-e', codigo],
        {
            cwd: raizProyecto,
            encoding: 'utf8',
            timeout: 10000,
            env: {
                ...process.env,
                RUTA_PRUEBA: rutaArchivo
            }
        }
    ).trim();
}

console.log('========================================');
console.log('PRUEBA DE PERSISTENCIA - PC-02');
console.log('========================================');
console.log('Fecha:', new Date().toISOString());
console.log('Node.js:', process.version);
console.log('Sistema operativo:', process.platform);

try {
    console.log('\nPROCESO 1: CREACION DE TAREA');

    const resultadoCreacion = ejecutarProceso(`
        import { GestorTareas } from './src/gestorTareas.js';
        import { RepositorioJSON } from './src/repositorioJSON.js';

        const repositorio = new RepositorioJSON(
            process.env.RUTA_PRUEBA
        );

        const gestor = new GestorTareas(repositorio);

        const tarea = gestor.crearTarea(
            'Verificar persistencia',
            'Informacion conservada entre procesos'
        );

        console.log(JSON.stringify({
            pid: process.pid,
            tarea
        }));
    `);

    const proceso1 = JSON.parse(resultadoCreacion);

    console.log('PID:', proceso1.pid);
    console.log('Tarea creada:');
    console.log(JSON.stringify(proceso1.tarea, null, 2));
    console.log('Proceso 1 finalizado correctamente.');

    assert.equal(fs.existsSync(rutaArchivo), true);

    const contenidoPersistido = fs.readFileSync(
        rutaArchivo,
        'utf8'
    );

    assert.deepEqual(
        JSON.parse(contenidoPersistido),
        [proceso1.tarea]
    );

    console.log('\nPROCESO 2: RECUPERACION DE TAREA');

    const resultadoConsulta = ejecutarProceso(`
        import { GestorTareas } from './src/gestorTareas.js';
        import { RepositorioJSON } from './src/repositorioJSON.js';

        const repositorio = new RepositorioJSON(
            process.env.RUTA_PRUEBA
        );

        const gestor = new GestorTareas(repositorio);

        const tareas = gestor.consultarTareas();

        console.log(JSON.stringify({
            pid: process.pid,
            tareas
        }));
    `);

    const proceso2 = JSON.parse(resultadoConsulta);

    console.log('PID:', proceso2.pid);
    console.log('Tareas recuperadas:');
    console.log(JSON.stringify(proceso2.tareas, null, 2));
    console.log('Proceso 2 finalizado correctamente.');

    assert.equal(proceso2.tareas.length, 1);

    assert.deepEqual(
        proceso2.tareas[0],
        proceso1.tarea
    );

    assert.equal(
        fs.readFileSync(rutaArchivo, 'utf8'),
        contenidoPersistido
    );

    assert.equal(
        fs.readFileSync(rutaOriginal, 'utf8'),
        contenidoOriginal
    );

    console.log('\n========================================');
    console.log('RESUMEN DE RESULTADOS');
    console.log('========================================');
    console.log('Procesos independientes ejecutados: 2');
    console.log('Identificador: CONSERVADO');
    console.log('Titulo: CONSERVADO');
    console.log('Descripcion: CONSERVADA');
    console.log('Estado: CONSERVADO');
    console.log('Archivo persistente: CONSERVADO');
    console.log('Datos originales del proyecto: SIN CAMBIOS');
    console.log('Resultado PC-02: APROBADO');
    console.log('========================================');

} catch (error) {
    console.error('\nResultado PC-02: NO APROBADO');
    console.error('Detalle:', error.message);
    process.exitCode = 1;

} finally {
    fs.rmSync(directorioTemporal, {
        recursive: true,
        force: true
    });

    console.log('Directorio temporal eliminado.');
}
