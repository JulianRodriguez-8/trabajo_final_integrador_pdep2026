import readlineSync from "readline-sync";       // lee lo que se escribe en la terminal (espera el Enter)
import type { Tarea } from "../dominio/Tarea.js"; // import type: solo se usa como tipo
import { formatearResumen } from "./formato.js";

// Muestra la lista numerada y devuelve la tarea elegida, o null si elige 0 (volver)
// Lo usan varios menús: el "listar + elegir + validar" se escribe una sola vez
export const elegirTarea = (tareas: readonly Tarea[]): Tarea | null => {
    // forEach está bien acá: imprimir es presentación, no transforma datos
    // El usuario ve la lista desde 1, por eso indice + 1
    tareas.forEach((tarea, indice) => console.log(formatearResumen(tarea, indice + 1)));
    console.log("0. Volver");

    // while(true) + return: sale de la función sin necesitar break
    while (true) {
        // questionInt vuelve a preguntar sola si no escribe un entero
        const numero = readlineSync.questionInt("Elegí una tarea por su número: ");

        if (numero === 0) {
            return null; // volver no es un error, es una respuesta normal: null y no una excepción
        }
        if (numero >= 1 && numero <= tareas.length) {
            return tareas[numero - 1]; // la posición 3 del usuario es tareas[2]
        }
        console.log("Número inválido. Probá de nuevo."); // fuera de rango: avisa y da otra vuelta
    }
};