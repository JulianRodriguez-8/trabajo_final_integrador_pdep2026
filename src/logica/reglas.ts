// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// EstadoTarea solo como TIPO: para declarar la lista de estados de abajo
import type { EstadoTarea } from "../dominio/Tipos.js";
// Dificil como VALOR normal (sin "type"): la necesito en ejecución para usar instanceof
import { Dificil } from "../dominio/dificultad/Dificil.js";

// Los estados en los que una tarea todavía NO terminó
// "Terminada" y "Cancelada" quedan afuera a propósito
const ESTADOS_SIN_TERMINAR: readonly EstadoTarea[] = Object.freeze(["Pendiente", "En curso"]);

// ============================================================
// REGLAS SIMPLES: cada una responde UNA pregunta sobre UNA tarea
// ============================================================

// ¿La tarea todavía no terminó? Mira solo el estado
export const estaSinTerminar = (tarea: Tarea): boolean => 
    // includes responde true si la lista contiene ese estado
    ESTADOS_SIN_TERMINAR.includes(tarea.estado);

// ¿La tarea es de dificultad Difícil? Mira solo la dificultad
export const esDificil = (tarea: Tarea): boolean =>
    // instanceof pregunta "¿este objeto se creó con la clase Dificil?"
    tarea.dificultad instanceof Dificil;


export const estaVencida = (tarea: Tarea, hoy: string): boolean =>
    tarea.vencimiento !== null && tarea.vencimiento < hoy;      // tiene fecha Y es anterior a hoy

// ============================================================
// REGLAS COMPUESTAS: se arman combinando las simples
// ============================================================

// NUEVO: ¿la tarea sigue "abierta"? Activa (no eliminada) y sin terminar
// Es una regla con nombre propio para NO repetir esta condición en varios lados
export const estaAbierta = (tarea: Tarea): boolean =>
    // Va primero estaActiva: es la lectura más barata y una eliminada no cuenta para ningún reporte
    // "&&" corta apenas una da false, así que no evalúa la segunda si la primera falla
    tarea.estaActiva() && estaSinTerminar(tarea);

export const tareasVencidas = (
    tareas: readonly Tarea[],
    hoy: string
): readonly Tarea[] =>
    tareas.filter(tarea => tarea.estaActiva() && estaVencida(tarea, hoy)); // no eliminada Y vencida