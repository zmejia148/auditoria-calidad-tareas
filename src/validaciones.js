
export const ESTADOS_VALIDOS = Object.freeze([
    'pendiente',
    'en_progreso',
    'completada'
]);

export function validarTitulo(titulo) {
    if (typeof titulo !== 'string') {
        throw new TypeError('El título debe ser una cadena de texto');
    }

    const tituloLimpio = titulo.trim();

    if (tituloLimpio.length === 0) {
        throw new RangeError('El título no puede estar vacío');
    }

    if (tituloLimpio.length > 100) {
        throw new RangeError(
            'El título no puede superar los 100 caracteres'
        );
    }

    return tituloLimpio;
}

export function validarDescripcion(descripcion = '') {
    if (typeof descripcion !== 'string') {
        throw new TypeError(
            'La descripción debe ser una cadena de texto'
        );
    }

    const descripcionLimpia = descripcion.trim();

    if (descripcionLimpia.length > 500) {
        throw new RangeError(
            'La descripción no puede superar los 500 caracteres'
        );
    }

    return descripcionLimpia;
}

export function validarEstado(estado) {
    if (typeof estado !== 'string') {
        throw new TypeError('El estado debe ser una cadena de texto');
    }

    if (!ESTADOS_VALIDOS.includes(estado)) {
        throw new RangeError('Estado de tarea no válido');
    }

    return estado;
}

export function validarId(id) {
    if (typeof id !== 'string' || id.trim().length === 0) {
        throw new TypeError('El identificador no es válido');
    }

    return id.trim();
}
