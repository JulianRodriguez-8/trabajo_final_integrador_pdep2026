import type { Tarea } from "../dominio/Tarea.js";
import { tareasVencidas } from "../logica/reglas.js"; // la consulta lógica, ya hecha en logica/

// void: mostrar no cambia las tareas, index.ts no guarda nada
export const ejecutarMenuVencidas = (tareas: readonly Tarea[]): void => {
    console.log("\n=== TAREAS VENCIDAS ===");

    // Hoy en AAAA-MM-DD con hora local ("sv-SE" escribe justo ese formato)
    // El reloj se lee acá y se le pasa a la regla pura por parámetro
    const hoy = new Date().toLocaleDateString("sv-SE");

    const vencidas = tareasVencidas(tareas, hoy);

    if (vencidas.length === 0) {
        console.log("No hay tareas vencidas.");
        return;
    }

    // forEach está bien: imprimir es presentación. El usuario cuenta desde 1, por eso indice + 1
    vencidas.forEach((tarea, indice) =>
        console.log(`${indice + 1}. ${tarea.titulo} | ${tarea.estado} | venció el ${tarea.vencimiento}`)
    );
    console.log(`Total: ${vencidas.length}`);
};