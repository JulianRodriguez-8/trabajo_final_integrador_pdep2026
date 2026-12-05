import type { Tarea } from "../dominio/Tarea.js";          // solo tipo
import { tareasVencidas } from "../logica/reglas.js";      // la consulta que ya tenés en logica/

// Muestra todas las tareas vencidas
export const ejecutarMenuVencidas = (tareas: readonly Tarea[]): void => {
    console.log("\n=== TAREAS VENCIDAS ===");

    // Fecha de hoy en AAAA-MM-DD con la hora de tu compu
    // "sv-SE" (sueco) escribe la fecha justo en ese formato
    const hoy = new Date().toLocaleDateString("sv-SE");

    const vencidas = tareasVencidas(tareas, hoy); // la consulta lógica: devuelve la lista de vencidas

    if (vencidas.length === 0) {                  // si no hay ninguna, aviso y termino
        console.log("No hay tareas vencidas.");
        return;
    }

    // un renglón por tarea: número, título, estado y fecha en que venció
    vencidas.forEach((tarea, indice) =>
        console.log(`${indice + 1}. ${tarea.titulo} | ${tarea.estado} | venció el ${tarea.vencimiento}`)
    );
    console.log(`Total: ${vencidas.length}`);      // cuántas son
};