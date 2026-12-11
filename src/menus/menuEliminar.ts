import readlineSync from "readline-sync";
import type { Tarea } from "../dominio/Tarea.js";
import { eliminarTarea, filtrarActivas } from "../funcional/gestionTareas.js"; // eliminarTarea = soft delete
import { elegirTarea } from "./listado.js";

// Devuelve la lista (no void) porque eliminar SÍ cambia las tareas: index.ts la reemplaza y la guarda
export const ejecutarMenuEliminar = (tareas: readonly Tarea[]): readonly Tarea[] => {
    console.log("\n=== ELIMINAR TAREA ===");

    const activas = filtrarActivas(tareas); // las ya eliminadas no se vuelven a eliminar
    if (activas.length === 0) {
        console.log("No hay tareas para eliminar.");
        return tareas; // la MISMA lista: index.ts ve que no cambió y no guarda
    }

    const elegida = elegirTarea(activas); // por posición, nunca se tipea el UUID
    if (elegida === null) {
        return tareas;
    }

    // Confirmación: eliminar es delicado
    // trim() saca espacios y toLowerCase() hace que "S" y "s" valgan igual
    const respuesta = readlineSync
        .question(`¿Eliminar "${elegida.titulo}"? (s/n): `)
        .trim()
        .toLowerCase();

    // Todo lo que no sea "s" cancela: ante la duda, no se elimina
    if (respuesta !== "s") {
        console.log("Operación cancelada.");
        return tareas;
    }

    // Se pasan TODAS las tareas, no solo las activas: si no, se perdería el historial (soft delete)
    // El reloj se lee acá, después de confirmar: la fecha es la de la decisión
    const nuevaLista = eliminarTarea(tareas, elegida.id, new Date());

    console.log("Tarea eliminada.");
    return nuevaLista;
};