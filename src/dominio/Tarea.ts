import type { DatosTarea, EstadoTarea, CambiosTarea } from "./Tipos.js";
import type { Dificultad } from "./dificultad/Dificultad.js";
import { Facil } from "./dificultad/Facil.js";
export class Tarea {
    //cada campos se asigna una sola vez en el constructor y se marca como readonly para que no pueda ser modificado desde afuera
    readonly id: string;
    readonly titulo: string;
    readonly descripcion: string | null;
    readonly estado: EstadoTarea;
    readonly vencimiento: string | null; //AAAA-MM-DD 
    readonly dificultad: Dificultad;   //objeto
    readonly creacion: Date;
    readonly ultimaEdicion: Date;
    readonly eliminada: boolean; // baja lógica

    constructor(datos: DatosTarea) { // Se ejecuta al hacer new Tarea(datos)
        this.id = datos.id; // Conserva el id recibido;
        this.titulo = datos.titulo;
        this.descripcion = datos.descripcion ?? null;
        this.estado = datos.estado ?? "Pendiente";
        this.vencimiento = datos.vencimiento ?? null;
        this.dificultad = datos.dificultad ?? new Facil();
        this.creacion = datos.creacion;
        this.ultimaEdicion = datos.ultimaEdicion;
        this.eliminada = datos.eliminada ?? false;

        Object.freeze(this); // congela la tarea: desde acá nadie puede cambiarle un campo
    }
     //// Los métodos no modifican la tarea: devuelven una copia nueva
    marcarEliminada(ahora: Date): Tarea { 
        if (this.eliminada) { 
            // ya estaba eliminada lógicamente
            return this; 
        }
        return new Tarea({ 
            ...this, // spread, copia todas las propiedades actuales
            ultimaEdicion: ahora, //llega por parámetro 
            eliminada: true 
        });
    }

    actualizar(
        cambios: CambiosTarea, ahora: Date ): Tarea {
        if (this.eliminada) { // Una tarea eliminada no se edita
            return this; 
        }
        return new Tarea({
            ...this, 
            ...cambios, // Pisa solo los campos recibidos
            ultimaEdicion: ahora 
        });
    }

    estaActiva(): boolean {
        return !this.eliminada;
    }
}
