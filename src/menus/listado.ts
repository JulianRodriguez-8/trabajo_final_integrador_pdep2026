// readlineSync: lee lo que el usuario escribe en la terminal (el programa espera hasta el Enter)
import readlineSync from "readline-sync";
// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// formatearResumen devuelve el texto de UNA línea por tarea (el console.log lo hago acá)
import { formatearResumen } from "./formato.js";

// Muestra la lista numerada y deja elegir una tarea por su número
// Devuelve la tarea elegida, o null si el usuario eligió 0 (volver)
// Lo comparten varios menús: así el bloque "listar + elegir + validar rango" se escribe UNA sola vez
export const elegirTarea = (tareas: readonly Tarea[]): Tarea | null => {
    // forEach acá está bien: imprimir es presentación, no estoy transformando datos
    // "indice" arranca en 0, pero el usuario ve la lista desde 1, por eso indice + 1
    tareas.forEach((tarea, indice) => console.log(formatearResumen(tarea, indice + 1)));
    console.log("0. Volver");

    // while (true) con return adentro: corta la función sin necesitar break (igual que en prompts.ts)
    while (true) {
        // questionInt repite sola la pregunta si el usuario escribe algo que no es un número entero
        const numero = readlineSync.questionInt("Elegi una tarea por su numero: ");

        if (numero === 0) {
            return null; // eligió volver: no es un error, es una respuesta normal, por eso null y no una excepción
        }
        if (numero >= 1 && numero <= tareas.length) { // ¿el número está dentro de la lista?
            return tareas[numero - 1]; // al revés que antes: la posición 3 del usuario es tareas[2]
        }
        console.log("Número inváslido. Probá de nuevo."); // fuera de rango: aviso y el while da otra vuelta
    }
};