// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// EstadoTarea solo como TIPO: para declarar la lista de estados de abajo
import type { EstadoTarea } from "../dominio/Tipos.js";
// Dificil como VALOR normal (sin "type"): la necesito en ejecución para usar instanceof
import { Dificil } from "../dominio/dificultad/Dificil.js";

// Los estados en los que una tarea todavía NO terminó
// "Terminada" y "Cancelada" quedan afuera a propósito
const ESTADOS_SIN_TERMINAR: readonly EstadoTarea[] = ["Pendiente", "En curso"];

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

// ¿La tarea tiene vencimiento y ya pasó? Mira solo la fecha
// "hoy" llega por PARÁMETRO (texto AAAA-MM-DD): así la regla es pura, no mira el reloj
export const estaVencida = (tarea: Tarea, hoy: string): boolean =>
    // Sin vencimiento (null) no hay nada que probar: false (universo cerrado)
    // Con fecha, comparo textos con "<": en formato AAAA-MM-DD, orden de texto = orden de fechas
    tarea.vencimiento !== null && tarea.vencimiento < hoy;

// ============================================================
// REGLAS COMPUESTAS: se arman combinando las simples
// ============================================================

// NUEVO: ¿la tarea sigue "abierta"? Activa (no eliminada) y sin terminar
// Es una regla con nombre propio para NO repetir esta condición en varios lados
export const estaAbierta = (tarea: Tarea): boolean =>
    // Va primero estaActiva: es la lectura más barata y una eliminada no cuenta para ningún reporte
    // "&&" corta apenas una da false, así que no evalúa la segunda si la primera falla
    tarea.estaActiva() && estaSinTerminar(tarea);

// NUEVO: prioridad alta = abierta Y (difícil O vencida)
// Los paréntesis son clave: sin ellos, "&&" se evalúa antes que "||" y la regla diría otra cosa
export const esPrioridadAlta = (tarea: Tarea, hoy: string): boolean =>
    estaAbierta(tarea) && (esDificil(tarea) || estaVencida(tarea, hoy));

// ============================================================
// CONSULTAS: aplican una regla a toda la lista con filter
// ============================================================

// NUEVO: tareas vencidas que siguen abiertas
// Una tarea terminada con fecha vieja NO aparece: ya no hay nada pendiente
export const tareasVencidas = (
    tareas: readonly Tarea[],   // lista de entrada, de solo lectura
    hoy: string                 // fecha de hoy AAAA-MM-DD, la pasa quien llama
): readonly Tarea[] =>          // devuelve otra lista de solo lectura
    // filter pide una función de UN parámetro (la tarea), así que uso una flecha que "carga" hoy
    tareas.filter(tarea => estaAbierta(tarea) && estaVencida(tarea, hoy));

// NUEVO: tareas de prioridad alta
export const tareasPrioridadAlta = (
    tareas: readonly Tarea[],   // lista de entrada
    hoy: string                 // fecha de hoy AAAA-MM-DD
): readonly Tarea[] =>
    // misma idea: la flecha recibe la tarea y le agrega hoy a la regla
    tareas.filter(tarea => esPrioridadAlta(tarea, hoy));

// NUEVO: tareas relacionadas a una tarea (un solo nivel, sin recursión)
export const tareasRelacionadas = (
    tareas: readonly Tarea[],   // todas las tareas donde busco
    tarea: Tarea                // la tarea de la que quiero saber las relacionadas
): readonly Tarea[] =>
    tareas.filter(otra =>
        // 1° la más restrictiva: solo unas pocas tareas están en la lista de relacionadas
        tarea.relacionadas.includes(otra.id)
        // 2° no devolver la tarea consigo misma (por si alguien puso su propio id)
        && otra.id !== tarea.id
        // 3° que la relacionada no esté eliminada
        && otra.estaActiva()
    );