import type { Tarea } from "../dominio/Tarea.js";
import type { EstadoTarea, DificultadTarea } from "../dominio/Tipos.ts";

export interface ItemEstadistica {
    categoria: string;
    cantidad: number;
    porcentaje: number;
}

const ESTADOS: readonly EstadoTarea[] = Object.freeze(["Pendiente", "En curso", "Terminada", "Cancelada"]);
const DIFICULTADES: readonly DificultadTarea[] = Object.freeze(["Fácil", "Media", "Difícil"]);

export const totalTareas = (tareas: readonly Tarea[]): number => tareas.length;

const calcularPorcentaje = (cantidad: number, total: number): number =>
    total === 0 ? 0 : (cantidad / total) * 100;

// Devuelve el texto de la categoría de una tarea, según la propiedad que me pidan
// Hace falta porque la dificultad ahora es un OBJETO: hay que mirar su .nombre
const categoriaDe = (tarea: Tarea, propiedad: "estado" | "dificultad"): string =>
    propiedad === "estado"
        ? tarea.estado               // el estado ya es un texto: lo uso directo
        : tarea.dificultad.nombre;   // la dificultad es un objeto: uso su nombre ("Fácil", "Media" o "Difícil")
        
const estadisticasPor = (
    tareas: readonly Tarea[],
    categorias: readonly string[],
    propiedad: "estado" | "dificultad"
): readonly ItemEstadistica[] =>
    categorias.map(categoria => {
        const cantidad = tareas.filter(tarea => categoriaDe(tarea, propiedad) === categoria).length // ahora comparo texto con texto
        return { categoria, cantidad, porcentaje: calcularPorcentaje(cantidad, tareas.length) };
    });

export const estadisticasPorEstado = (tareas: readonly Tarea[]): readonly ItemEstadistica[] =>
    estadisticasPor(tareas, ESTADOS, "estado");

export const estadisticasPorDificultad = (tareas: readonly Tarea[]): readonly ItemEstadistica[] =>
    estadisticasPor(tareas, DIFICULTADES, "dificultad");