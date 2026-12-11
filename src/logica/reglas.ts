
import type { Tarea } from "../dominio/Tarea.js";

import type { EstadoTarea } from "../dominio/Tipos.js";

import { Dificil } from "../dominio/dificultad/Dificil.js";

// "Terminada" y "Cancelada" quedan afuera
const ESTADOS_SIN_TERMINAR: readonly EstadoTarea[] = Object.freeze(["Pendiente", "En curso"]);


// REGLAS SIMPLES

export const estaSinTerminar = (tarea: Tarea): boolean => 
    // includes responde true si la lista contiene ese estado
    ESTADOS_SIN_TERMINAR.includes(tarea.estado);


export const esDificil = (tarea: Tarea): boolean =>
    // instanceof pregunta si se creó con la clase Dificil
    tarea.dificultad instanceof Dificil;


// "hoy" llega por parámetro: la regla es pura, no mira el reloj
export const estaVencida = (tarea: Tarea, hoy: string): boolean =>
    tarea.vencimiento !== null && tarea.vencimiento < hoy;      

// REGLAS COMPUESTAs

export const estaAbierta = (tarea: Tarea): boolean =>
    
    tarea.estaActiva() && estaSinTerminar(tarea);
//consulta
export const tareasVencidas = (
    tareas: readonly Tarea[],
    hoy: string
): readonly Tarea[] =>
    tareas.filter(tarea => tarea.estaActiva() && estaVencida(tarea, hoy)); 
