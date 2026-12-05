
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export class RepositorioJSON {
    constructor(rutaArchivo = './data/tareas.json') {
        this.rutaArchivo = path.resolve(rutaArchivo);
        this.inicializar();
    }

    inicializar() {
        try {
            fs.mkdirSync(
                path.dirname(this.rutaArchivo),
                { recursive: true }
            );

            if (!fs.existsSync(this.rutaArchivo)) {
                fs.writeFileSync(
                    this.rutaArchivo,
                    '[]',
                    { encoding: 'utf8', flag: 'wx' }
                );
            }
        } catch (error) {
            throw new Error(
                `Error al inicializar el almacenamiento: ${error.message}`
            );
        }
    }

    obtenerTodas() {
        try {
            const contenido = fs.readFileSync(
                this.rutaArchivo,
                'utf8'
            );

            const tareas = JSON.parse(contenido);

            if (!Array.isArray(tareas)) {
                throw new Error(
                    'El archivo debe contener un arreglo de tareas'
                );
            }

            return tareas;
        } catch (error) {
            throw new Error(
                `Error al leer el almacenamiento: ${error.message}`
            );
        }
    }

    guardarTodas(tareas) {
        if (!Array.isArray(tareas)) {
            throw new TypeError(
                'Las tareas deben almacenarse en un arreglo'
            );
        }

        const rutaTemporal =
            `${this.rutaArchivo}.${randomUUID()}.tmp`;

        try {
            fs.writeFileSync(
                rutaTemporal,
                JSON.stringify(tareas, null, 2),
                'utf8'
            );

            fs.renameSync(
                rutaTemporal,
                this.rutaArchivo
            );
        } catch (error) {
            if (fs.existsSync(rutaTemporal)) {
                try {
                    fs.unlinkSync(rutaTemporal);
                } catch {
                    // Se conserva el error original.
                }
            }

            throw new Error(
                `Error al guardar el almacenamiento: ${error.message}`
            );
        }
    }
}
