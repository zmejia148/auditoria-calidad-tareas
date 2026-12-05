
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

import { GestorTareas } from '../src/gestorTareas.js';
import { RepositorioJSON } from '../src/repositorioJSON.js';

describe('Gestor de tareas - Pruebas funcionales', () => {

    let directorioTemporal;
    let rutaArchivo;
    let repositorio;
    let gestor;

    beforeEach(() => {
        directorioTemporal = fs.mkdtempSync(
            path.join(os.tmpdir(), 'gestor-tareas-')
        );

        rutaArchivo = path.join(
            directorioTemporal,
            'tareas.json'
        );

        repositorio = new RepositorioJSON(rutaArchivo);
        gestor = new GestorTareas(repositorio);
    });

    afterEach(() => {
        fs.rmSync(directorioTemporal, {
            recursive: true,
            force: true
        });
    });

    // ==========================================
    // PRUEBAS FUNCIONALES POSITIVAS
    // ==========================================

    test('CP-01: Crear una tarea válida', () => {
        const tarea = gestor.crearTarea(
            'Estudiar',
            'Revisar apuntes'
        );

        expect(tarea.id).toMatch(
            /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
        );

        expect(tarea.titulo).toBe('Estudiar');
        expect(tarea.descripcion).toBe('Revisar apuntes');
        expect(tarea.estado).toBe('pendiente');

        expect(repositorio.obtenerTodas()).toEqual([tarea]);
    });

    test('CP-02: Crear una tarea sin descripción', () => {
        const tarea = gestor.crearTarea('Leer');

        expect(tarea.titulo).toBe('Leer');
        expect(tarea.descripcion).toBe('');
        expect(tarea.estado).toBe('pendiente');
    });

    test('CP-03: Generar identificadores únicos', () => {
        const tarea1 = gestor.crearTarea('Estudiar');
        const tarea2 = gestor.crearTarea('Estudiar');

        expect(tarea1.id).not.toBe(tarea2.id);
        expect(gestor.consultarTareas()).toHaveLength(2);
    });

    test('CP-04: Consultar todas las tareas', () => {
        const tarea1 = gestor.crearTarea('Estudiar');
        const tarea2 = gestor.crearTarea('Trabajar');

        const tareas = gestor.consultarTareas();

        expect(tareas).toHaveLength(2);
        expect(tareas).toEqual([tarea1, tarea2]);
    });

    test('CP-05: Consultar una tarea individual', () => {
        gestor.crearTarea('Primera tarea');

        const tarea = gestor.crearTarea(
            'Segunda tarea',
            'Descripción de prueba'
        );

        const resultado = gestor.consultarTarea(tarea.id);

        expect(resultado).toEqual(tarea);
    });

    test('CP-06: Actualizar el estado de una tarea', () => {
        const tarea = gestor.crearTarea('Estudiar');

        const enProgreso = gestor.actualizarEstado(
            tarea.id,
            'en_progreso'
        );

        expect(enProgreso.estado).toBe('en_progreso');

        expect(
            gestor.consultarTarea(tarea.id).estado
        ).toBe('en_progreso');

        const completada = gestor.actualizarEstado(
            tarea.id,
            'completada'
        );

        expect(completada.estado).toBe('completada');

        expect(
            gestor.consultarTarea(tarea.id).estado
        ).toBe('completada');
    });

    test('CP-07: Eliminar una tarea existente', () => {
        const tarea = gestor.crearTarea('Eliminar tarea');
        const otraTarea = gestor.crearTarea('Conservar tarea');

        const eliminada = gestor.eliminarTarea(tarea.id);

        expect(eliminada).toEqual(tarea);

        expect(gestor.consultarTareas()).toEqual([
            otraTarea
        ]);

        expect(() => {
            gestor.consultarTarea(tarea.id);
        }).toThrow('Tarea no encontrada');
    });

    test('CP-08: Normalizar espacios en los textos', () => {
        const tarea = gestor.crearTarea(
            '   Estudiar   ',
            '   Revisar apuntes   '
        );

        expect(tarea.titulo).toBe('Estudiar');
        expect(tarea.descripcion).toBe('Revisar apuntes');

        expect(
            repositorio.obtenerTodas()
        ).toEqual([tarea]);
    });

    // ==========================================
    // PRUEBAS NEGATIVAS
    // ==========================================

    test('CP-18: Rechazar un estado no permitido', () => {
        const tarea = gestor.crearTarea('Estudiar');

        expect(() => {
            gestor.actualizarEstado(
                tarea.id,
                'cancelada'
            );
        }).toThrow(RangeError);

        expect(
            gestor.consultarTarea(tarea.id).estado
        ).toBe('pendiente');
    });

    test('CP-19: Rechazar un tipo de estado incorrecto', () => {
        const tarea = gestor.crearTarea('Estudiar');

        expect(() => {
            gestor.actualizarEstado(tarea.id, 1);
        }).toThrow(TypeError);

        expect(
            gestor.consultarTarea(tarea.id).estado
        ).toBe('pendiente');
    });

    test('CP-20: Rechazar un identificador vacío', () => {
        expect(() => {
            gestor.consultarTarea('');
        }).toThrow(TypeError);
    });

    test('CP-21: Rechazar un identificador de tipo incorrecto', () => {
        expect(() => {
            gestor.consultarTarea(123);
        }).toThrow(TypeError);
    });

    test('CP-22: Consultar una tarea inexistente', () => {
        expect(() => {
            gestor.consultarTarea('id-inexistente');
        }).toThrow('Tarea no encontrada');
    });

    test('CP-23: Actualizar una tarea inexistente', () => {
        const tarea = gestor.crearTarea('Estudiar');

        expect(() => {
            gestor.actualizarEstado(
                'id-inexistente',
                'completada'
            );
        }).toThrow('Tarea no encontrada');

        expect(
            gestor.consultarTareas()
        ).toEqual([tarea]);
    });

    test('CP-24: Eliminar una tarea inexistente', () => {
        const tarea = gestor.crearTarea('Estudiar');

        expect(() => {
            gestor.eliminarTarea('id-inexistente');
        }).toThrow('Tarea no encontrada');

        expect(
            gestor.consultarTareas()
        ).toEqual([tarea]);
    });

    // ==========================================
    // PRUEBAS DE PERSISTENCIA E INTEGRIDAD
    // ==========================================

    test('CP-25: Recuperar tareas desde una nueva instancia', () => {
        const tarea = gestor.crearTarea(
            'Estudiar',
            'Prueba de persistencia'
        );

        const nuevoRepositorio =
            new RepositorioJSON(rutaArchivo);

        const nuevoGestor =
            new GestorTareas(nuevoRepositorio);

        const tareaRecuperada =
            nuevoGestor.consultarTarea(tarea.id);

        expect(tareaRecuperada).toEqual(tarea);
    });

    test('CP-30: Conservar los datos ante entradas inválidas', () => {
        const tarea = gestor.crearTarea(
            'Tarea válida',
            'Información que debe conservarse'
        );

        const contenidoAnterior = fs.readFileSync(
            rutaArchivo,
            'utf8'
        );

        expect(() => {
            gestor.crearTarea('');
        }).toThrow(RangeError);

        expect(() => {
            gestor.crearTarea('Otra tarea', 123);
        }).toThrow(TypeError);

        expect(() => {
            gestor.actualizarEstado(
                tarea.id,
                'estado-invalido'
            );
        }).toThrow(RangeError);

        const contenidoPosterior = fs.readFileSync(
            rutaArchivo,
            'utf8'
        );

        expect(contenidoPosterior).toBe(contenidoAnterior);

        expect(
            gestor.consultarTareas()
        ).toEqual([tarea]);
    });
});
