// readlineSync: lee lo que el usuario escribe en la terminal (el programa espera hasta el Enter)
import readlineSync from "readline-sync";
// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// eliminarTarea marca una tarea como eliminada (soft delete); filtrarActivas saca las ya eliminadas
import { eliminarTarea, filtrarActivas } from "../funcional/gestionTareas.js";
// Muestra la lista numerada y devuelve la tarea elegida (o null si eligió 0)
import { elegirTarea } from "./listado.js";

// Elige una tarea, pide confirmación y devuelve la lista con esa tarea eliminada
// Devuelve la lista (y no void) porque eliminar SÍ cambia las tareas: index.ts la reemplaza y la guarda
export const ejecutarMenuEliminar = (tareas: readonly Tarea[]): readonly Tarea[] => {
    console.log("\n=== ELIMINAR TAREA ===");

    // Solo se pueden eliminar las que todavía están activas
    const activas = filtrarActivas(tareas);
    if (activas.length === 0) {
        console.log("No hay tareas para eliminar.");
        return tareas; // devuelvo la MISMA lista: no cambió nada
    }

    // El usuario elige por posición en la lista de activas; nunca tipea el UUID
    const elegida = elegirTarea(activas);
    if (elegida === null) {
        return tareas; // eligió 0 (volver): nada cambia
    }

    // Pido confirmación porque eliminar es una acción delicada
    // La plantilla ` ` mete el título en la pregunta: ${elegida.titulo} se reemplaza por su valor
    // trim() saca espacios y toLowerCase() hace que "S" y "s" valgan igual
    const respuesta = readlineSync
        .question(`¿Eliminar "${elegida.titulo}"? (s/n): `)
        .trim()
        .toLowerCase();

    // Cualquier respuesta que NO sea "s" cancela (Enter, "n", "hola"...)
    // Ante la duda, no se elimina: es más seguro que exigir una "n" explícita
    if (respuesta !== "s") {
        console.log("Operación cancelada.");
        return tareas; // devuelvo la MISMA lista: no hace falta guardar nada
    }

    // eliminarTarea recibe TODAS las tareas (no solo las activas):
    // si recibiera solo las activas, devolvería una lista sin las eliminadas y se perdería el historial
    // El id sale de "elegida": el usuario eligió por posición y la tarea ya trae su id
    // new Date() se mira ACÁ y recién DESPUÉS de confirmar: la fecha es la de la decisión del usuario
    const nuevaLista = eliminarTarea(tareas, elegida.id, new Date());

    console.log("Tarea eliminada.");
    return nuevaLista; // lista nueva: la original no se tocó
};