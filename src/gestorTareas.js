
import { randomUUID } from 'node:crypto';

import { RepositorioJSON } from './repositorioJSON.js';

import {
    validarTitulo,
    validarDescripcion,
    validarEstado,
    validarId
} from './validaciones.js';

export class GestorTareas {
    #repositorio;

    constructor(repositorio = new RepositorioJSON()) {
        this.#repositorio = repositorio;
    }

    crearTarea(titulo, descripcion = '') {
        const tituloValido = validarTitulo(titulo);
        const descripcionValida =
            validarDescripcion(descripcion);

        const tareas = this.#repositorio.obtenerTodas();

        const nuevaTarea = {
            id: randomUUID(),
            titulo: tituloValido,
            descripcion: descripcionValida,
            estado: 'pendiente'
        };

        tareas.push(nuevaTarea);

        this.#repositorio.guardarTodas(tareas);

        return nuevaTarea;
    }

    consultarTareas() {
        return this.#repositorio.obtenerTodas();
    }

    consultarTarea(id) {
        const idValido = validarId(id);
        const tareas = this.#repositorio.obtenerTodas();

        const indice = this.#buscarIndice(
            tareas,
            idValido
        );

        return tareas[indice];
    }

    actualizarEstado(id, estado) {
        const idValido = validarId(id);
        const estadoValido = validarEstado(estado);

        const tareas = this.#repositorio.obtenerTodas();

        const indice = this.#buscarIndice(
            tareas,
            idValido
        );

        tareas[indice].estado = estadoValido;

        this.#repositorio.guardarTodas(tareas);

        return tareas[indice];
    }

    eliminarTarea(id) {
        const idValido = validarId(id);
        const tareas = this.#repositorio.obtenerTodas();

        const indice = this.#buscarIndice(
            tareas,
            idValido
        );

        const [tareaEliminada] = tareas.splice(indice, 1);

        this.#repositorio.guardarTodas(tareas);

        return tareaEliminada;
    }

    #buscarIndice(tareas, id) {
        const indice = tareas.findIndex(
            tarea => tarea.id === id
        );

        if (indice === -1) {
            throw new Error('Tarea no encontrada');
        }

        return indice;
    }
}
