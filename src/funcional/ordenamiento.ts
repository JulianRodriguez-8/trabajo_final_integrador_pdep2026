
import type { Tarea } from "../dominio/Tarea.js";


// Comparador = una función que recibe 2 tareas y devuelve un número
// negativo= a va antes que b, positivo= a va después de b, 0=empatan
export type Comparador = (a: Tarea, b: Tarea) => number;


const SIN_VENCIMIENTO = "9999-12-31";


export const porTitulo: Comparador = (a, b) =>
    // localeCompare entiende tildes y mayúsculas
    a.titulo.localeCompare(b.titulo);


export const porCreacion: Comparador = (a, b) =>
    // getTime() convierte la fecha en un número (milisegundos)
    a.creacion.getTime() - b.creacion.getTime();


export const porVencimiento: Comparador = (a, b) =>

    (a.vencimiento ?? SIN_VENCIMIENTO)
        .localeCompare(b.vencimiento ?? SIN_VENCIMIENTO);


export const porDificultad: Comparador = (a, b) =>
   
    a.dificultad.comparar(b.dificultad);

// Función de orden superior: recibe un comparador y devuelve otro con el orden al revés
export const invertir = (comparador: Comparador): Comparador =>
    
    (a, b) => comparador(b, a);

// Ordena una lista usando el comparador que le pasen, sin tocar la lista original
export const ordenarTareas = (
    tareas: readonly Tarea[],   
    comparador: Comparador      
): readonly Tarea[] =>          
    // [...tareas] hace una COPIA
    [...tareas].sort(comparador);