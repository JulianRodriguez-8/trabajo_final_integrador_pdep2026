import type { Tarea } from "../dominio/Tarea.js";
import type { CambiosTarea } from "../dominio/Tipos.js";
import { editarTarea, filtrarActivas } from "../funcional/gestionTareas.js";
import { tituloValido, descripcionValida } from "../validaciones/validaciones.js";
import { pedirTextoOpcional, pedirOpcionOpcional, esVencimientoValido } from "./prompts.js";
import { ESTADO_POR_OPCION, DIFICULTAD_POR_OPCION } from "./opciones.js";
import { elegirTarea } from "./listado.js";
import { formatearDetalle } from "./formato.js";

// Devuelve la lista (no void): editar cambia las tareas y index.ts las guarda
export const ejecutarMenuEditar = (tareas: readonly Tarea[]): readonly Tarea[] => {
    console.log("\n=== EDITAR TAREA ===");

    const activas = filtrarActivas(tareas);
    if (activas.length === 0) {
        console.log("No hay tareas para editar.");
        return tareas; // la MISMA lista: index.ts ve que no cambió y no guarda
    }

    const elegida = elegirTarea(activas);
    if (elegida === null) {
        return tareas;
    }

    console.log("\n" + formatearDetalle(elegida));
    console.log("Enter (o 0 en las opciones) deja el campo como está.");

    // null = el usuario no quiso cambiar ese campo
    const titulo = pedirTextoOpcional(
        "Nuevo título (Enter para no cambiarlo): ",
        tituloValido,
        "El título es demasiado largo."
    );
    const descripcion = pedirTextoOpcional(
        "Nueva descripción (Enter para no cambiarla): ",
        descripcionValida,
        "La descripción es demasiado larga."
    );
    const estado = pedirOpcionOpcional(
        "Nuevo estado (1 Pendiente, 2 En curso, 3 Terminada, 4 Cancelada, 0 para no cambiar): ",
        ESTADO_POR_OPCION
    );
    const dificultad = pedirOpcionOpcional(
        "Nueva dificultad (1 Fácil ★☆☆, 2 Media ★★☆, 3 Difícil ★★★, 0 para no cambiar): ",
        DIFICULTAD_POR_OPCION
    );
    const vencimiento = pedirTextoOpcional(
        "Nuevo vencimiento AAAA-MM-DD (Enter para no cambiarlo): ",
        esVencimientoValido,
        "Fecha inválida o ya pasada. Usá AAAA-MM-DD desde hoy en adelante, ej: 2026-12-31."
    );

    // Solo lo que se quiere cambiar. {} es válido: todos los campos son opcionales
    // Mutación local, sobre un objeto que todavía no salió del menú
    const cambios: CambiosTarea = {};
    if (titulo !== null) { cambios.titulo = titulo; }   // dentro del if, TS sabe que ya no es null (narrowing)
    if (descripcion !== null) { cambios.descripcion = descripcion; }
    if (estado !== null) { cambios.estado = estado; }
    if (dificultad !== null) { cambios.dificultad = dificultad; }
    if (vencimiento !== null) { cambios.vencimiento = vencimiento; }

    if (Object.keys(cambios).length === 0) { // sin claves = no se cambió nada
        console.log("No se ingresaron cambios.");
        return tareas;
    }

    // Todas las tareas, no solo las activas: si no, se perderían las eliminadas (soft delete)
    // El reloj se lee acá, después de pedir los datos
    const nuevaLista = editarTarea(tareas, elegida.id, cambios, new Date());

    console.log("Tarea actualizada.");
    return nuevaLista;
};