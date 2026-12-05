
import {
    describe,
    test,
    expect,
    beforeEach,
    afterEach
} from 'vitest';

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
    validarTitulo,
    validarDescripcion
} from '../src/validaciones.js';

import { GestorTareas } from '../src/gestorTareas.js';
import { RepositorioJSON } from '../src/repositorioJSON.js';

describe('Validaciones - Pruebas negativas y de frontera', () => {

    let directorioTemporal;
    let rutaArchivo;
    let gestor;

    beforeEach(() => {
        directorioTemporal = fs.mkdtempSync(
            path.join(os.tmpdir(), 'validaciones-tareas-')
        );

        rutaArchivo = path.join(
            directorioTemporal,
            'tareas.json'
        );

        gestor = new GestorTareas(
            new RepositorioJSON(rutaArchivo)
        );
    });

    afterEach(() => {
        fs.rmSync(directorioTemporal, {
            recursive: true,
            force: true
        });
    });

    // ==========================================
    // VALIDACIONES DEL TÍTULO
    // ==========================================

    test('CP-09: Rechazar un título vacío', () => {
        expect(() => {
            validarTitulo('');
        }).toThrow(RangeError);

        expect(() => {
            gestor.crearTarea('');
        }).toThrow('El título no puede estar vacío');

        expect(gestor.consultarTareas()).toEqual([]);
    });

    test('CP-10: Rechazar un título con espacios', () => {
        expect(() => {
            validarTitulo('     ');
        }).toThrow(RangeError);

        expect(() => {
            gestor.crearTarea('     ');
        }).toThrow('El título no puede estar vacío');

        expect(gestor.consultarTareas()).toEqual([]);
    });

    test('CP-11: Rechazar un tipo de título incorrecto', () => {
        expect(() => {
            validarTitulo(123);
        }).toThrow(TypeError);

        expect(() => {
            gestor.crearTarea(123);
        }).toThrow(
            'El título debe ser una cadena de texto'
        );

        expect(gestor.consultarTareas()).toEqual([]);
    });

    test('CP-12: Aceptar la longitud mínima del título', () => {
        const titulo = 'A';

        expect(validarTitulo(titulo)).toBe(titulo);

        const tarea = gestor.crearTarea(titulo);

        expect(tarea.titulo).toBe(titulo);
        expect(tarea.titulo).toHaveLength(1);

        expect(gestor.consultarTareas()).toEqual([tarea]);
    });

    test('CP-13: Aceptar la longitud máxima del título', () => {
        const titulo = 'A'.repeat(100);

        expect(validarTitulo(titulo)).toBe(titulo);

        const tarea = gestor.crearTarea(titulo);

        expect(tarea.titulo).toHaveLength(100);
        expect(tarea.titulo).toBe(titulo);

        expect(gestor.consultarTareas()).toEqual([tarea]);
    });

    test('CP-14: Rechazar un título superior al límite', () => {
        const titulo = 'A'.repeat(101);

        const contenidoAnterior = fs.readFileSync(
            rutaArchivo,
            'utf8'
        );

        expect(() => {
            validarTitulo(titulo);
        }).toThrow(RangeError);

        expect(() => {
            gestor.crearTarea(titulo);
        }).toThrow(
            'El título no puede superar los 100 caracteres'
        );

        expect(gestor.consultarTareas()).toEqual([]);

        expect(
            fs.readFileSync(rutaArchivo, 'utf8')
        ).toBe(contenidoAnterior);
    });

    // ==========================================
    // VALIDACIONES DE LA DESCRIPCIÓN
    // ==========================================

    test('CP-15: Aceptar una descripción de 500 caracteres', () => {
        const descripcion = 'D'.repeat(500);

        expect(
            validarDescripcion(descripcion)
        ).toBe(descripcion);

        const tarea = gestor.crearTarea(
            'Estudiar',
            descripcion
        );

        expect(tarea.descripcion).toHaveLength(500);
        expect(tarea.descripcion).toBe(descripcion);

        expect(gestor.consultarTareas()).toEqual([tarea]);
    });

    test('CP-16: Rechazar una descripción superior al límite', () => {
        const descripcion = 'D'.repeat(501);

        expect(() => {
            validarDescripcion(descripcion);
        }).toThrow(RangeError);

        expect(() => {
            gestor.crearTarea(
                'Estudiar',
                descripcion
            );
        }).toThrow(
            'La descripción no puede superar los 500 caracteres'
        );

        expect(gestor.consultarTareas()).toEqual([]);
    });

    test('CP-17: Rechazar un tipo de descripción incorrecto', () => {
        expect(() => {
            validarDescripcion(123);
        }).toThrow(TypeError);

        expect(() => {
            gestor.crearTarea('Estudiar', 123);
        }).toThrow(
            'La descripción debe ser una cadena de texto'
        );

        expect(gestor.consultarTareas()).toEqual([]);
    });
});
