
import {
    describe,
    test,
    expect,
    beforeEach,
    afterEach,
    vi
} from 'vitest';

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { RepositorioJSON } from '../src/repositorioJSON.js';
import { GestorTareas } from '../src/gestorTareas.js';

describe('Repositorio JSON - Persistencia y recuperación', () => {

    let directorioTemporal;
    let rutaArchivo;
    let repositorio;

    beforeEach(() => {
        directorioTemporal = fs.mkdtempSync(
            path.join(os.tmpdir(), 'repositorio-tareas-')
        );

        rutaArchivo = path.join(
            directorioTemporal,
            'tareas.json'
        );

        repositorio = new RepositorioJSON(rutaArchivo);
    });

    afterEach(() => {
        vi.restoreAllMocks();

        fs.rmSync(directorioTemporal, {
            recursive: true,
            force: true
        });
    });

    // ==========================================
    // INICIALIZACIÓN Y RECUPERACIÓN
    // ==========================================

    test('CP-26: Inicializar un archivo inexistente', () => {
        const nuevaRuta = path.join(
            directorioTemporal,
            'nuevo',
            'tareas.json'
        );

        expect(fs.existsSync(nuevaRuta)).toBe(false);

        const nuevoRepositorio =
            new RepositorioJSON(nuevaRuta);

        expect(fs.existsSync(nuevaRuta)).toBe(true);

        expect(
            nuevoRepositorio.obtenerTodas()
        ).toEqual([]);

        const contenido = fs.readFileSync(
            nuevaRuta,
            'utf8'
        );

        expect(JSON.parse(contenido)).toEqual([]);
    });

    test('CP-27: Detectar JSON dañado sin sobrescribirlo', () => {
        const contenidoInvalido = '{"tareas":';

        fs.writeFileSync(
            rutaArchivo,
            contenidoInvalido,
            'utf8'
        );

        const gestor = new GestorTareas(repositorio);

        expect(() => {
            gestor.consultarTareas();
        }).toThrow('Error al leer el almacenamiento');

        expect(() => {
            gestor.crearTarea('Nueva tarea');
        }).toThrow('Error al leer el almacenamiento');

        const contenidoPosterior = fs.readFileSync(
            rutaArchivo,
            'utf8'
        );

        expect(contenidoPosterior).toBe(
            contenidoInvalido
        );
    });

    test('CP-28: Rechazar una estructura JSON incompatible', () => {
        const contenidoIncompatible = JSON.stringify({
            tareas: []
        });

        fs.writeFileSync(
            rutaArchivo,
            contenidoIncompatible,
            'utf8'
        );

        expect(() => {
            repositorio.obtenerTodas();
        }).toThrow(
            'El archivo debe contener un arreglo de tareas'
        );

        expect(
            fs.readFileSync(rutaArchivo, 'utf8')
        ).toBe(contenidoIncompatible);
    });

    // ==========================================
    // VALIDACIÓN DEL ALMACENAMIENTO
    // ==========================================

    test('CP-29: Rechazar el guardado de una estructura inválida', () => {
        const gestor = new GestorTareas(repositorio);

        const tarea = gestor.crearTarea(
            'Tarea válida'
        );

        const contenidoAnterior = fs.readFileSync(
            rutaArchivo,
            'utf8'
        );

        expect(() => {
            repositorio.guardarTodas({
                titulo: 'Estructura incorrecta'
            });
        }).toThrow(TypeError);

        expect(
            fs.readFileSync(rutaArchivo, 'utf8')
        ).toBe(contenidoAnterior);

        expect(
            repositorio.obtenerTodas()
        ).toEqual([tarea]);
    });

    // ==========================================
    // MANEJO DE ERRORES DE ALMACENAMIENTO
    // ==========================================

    test('CP-31: Controlar un error de inicialización', () => {
        const archivoPadre = path.join(
            directorioTemporal,
            'archivo.txt'
        );

        fs.writeFileSync(
            archivoPadre,
            'Este elemento es un archivo',
            'utf8'
        );

        const rutaInvalida = path.join(
            archivoPadre,
            'tareas.json'
        );

        expect(() => {
            new RepositorioJSON(rutaInvalida);
        }).toThrow(
            'Error al inicializar el almacenamiento'
        );

        expect(
            fs.readFileSync(archivoPadre, 'utf8')
        ).toBe('Este elemento es un archivo');
    });

    test('CP-32: Controlar un error de escritura y conservar los datos', () => {
        const gestor = new GestorTareas(repositorio);

        const tarea = gestor.crearTarea(
            'Tarea original',
            'Información que debe conservarse'
        );

        const contenidoAnterior = fs.readFileSync(
            rutaArchivo,
            'utf8'
        );

        const simulacion = vi.spyOn(
            fs,
            'renameSync'
        ).mockImplementation(() => {
            throw new Error(
                'Fallo de escritura simulado'
            );
        });

        try {
            expect(() => {
                gestor.crearTarea('Nueva tarea');
            }).toThrow(
                'Error al guardar el almacenamiento'
            );

            expect(simulacion).toHaveBeenCalled();

        } finally {
            simulacion.mockRestore();
        }

        const contenidoPosterior = fs.readFileSync(
            rutaArchivo,
            'utf8'
        );

        expect(contenidoPosterior).toBe(
            contenidoAnterior
        );

        expect(
            repositorio.obtenerTodas()
        ).toEqual([tarea]);

        const archivosTemporales = fs.readdirSync(
            directorioTemporal
        ).filter(
            archivo => archivo.endsWith('.tmp')
        );

        expect(archivosTemporales).toHaveLength(0);
    });
        test('PC-01: Controlar un fallo previo a la creacion del archivo temporal', () => {

        const gestor = new GestorTareas(repositorio);

        const tarea = gestor.crearTarea(
            'Tarea original',
            'Informacion que debe conservarse'
        );

        const contenidoAnterior = fs.readFileSync(
            rutaArchivo,
            'utf8'
        );

        const simulacion = vi.spyOn(
            fs,
            'writeFileSync'
        ).mockImplementation(() => {
            throw new Error(
                'Fallo simulado antes de crear el archivo temporal'
            );
        });

        try {

            expect(() =>
                gestor.crearTarea('Nueva tarea')
            ).toThrow(
                'Error al guardar el almacenamiento: Fallo simulado antes de crear el archivo temporal'
            );

            expect(simulacion).toHaveBeenCalledTimes(1);

        } finally {

            simulacion.mockRestore();

        }

        expect(
            fs.readFileSync(rutaArchivo, 'utf8')
        ).toBe(contenidoAnterior);

        expect(
            repositorio.obtenerTodas()
        ).toEqual([tarea]);

        const archivosTemporales = fs.readdirSync(
            directorioTemporal
        ).filter(
            archivo => archivo.endsWith('.tmp')
        );

        expect(archivosTemporales).toHaveLength(0);

    });
});
