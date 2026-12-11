import type { Tarea } from "../dominio/Tarea.js";           // import type: solo se usa como tipo
import type { EstadoTarea } from "../dominio/Tipos.js";
import { Dificil } from "../dominio/dificultad/Dificil.js"; // normal: se usa en ejecución (instanceof)

// "Terminada" y "Cancelada" quedan afuera a propósito
const ESTADOS_SIN_TERMINAR: readonly EstadoTarea[] = Object.freeze(["Pendiente", "En curso"]);

// Reglas simples: una pregunta sobre una tarea
export const estaSinTerminar = (tarea: Tarea): boolean =>
    ESTADOS_SIN_TERMINAR.includes(tarea.estado);

export const esDificil = (tarea: Tarea): boolean =>
    tarea.dificultad instanceof Dificil; // instanceof: ¿se creó con la clase Dificil?

// "hoy" llega por parámetro: la regla es pura, no mira el reloj
export const estaVencida = (tarea: Tarea, hoy: string): boolean =>
    tarea.vencimiento !== null && tarea.vencimiento < hoy; // sin fecha: false. Con AAAA-MM-DD, "<" compara fechas

// Regla compuesta: combina las simples
export const estaAbierta = (tarea: Tarea): boolean =>
    tarea.estaActiva() && estaSinTerminar(tarea);

// Consulta: la regla aplicada a toda la lista
export const tareasVencidas = (
    tareas: readonly Tarea[],
    hoy: string
): readonly Tarea[] =>
    tareas.filter(tarea => tarea.estaActiva() && estaVencida(tarea, hoy)); // la flecha "carga" hoy