// Tipos solo como TIPO: desaparecen al compilar
import type { EstadoTarea } from "../dominio/Tipos.js";
import type { Dificultad } from "../dominio/dificultad/Dificultad.js";
import type { Comparador } from "../funcional/ordenamiento.js";
// Valores normales (sin "type"): los uso con "new" o como funciones en ejecución
import { Facil } from "../dominio/dificultad/Facil.js";
import { Media } from "../dominio/dificultad/Media.js";
import { Dificil } from "../dominio/dificultad/Dificil.js";
import { porTitulo, porVencimiento, porCreacion, porDificultad } from "../funcional/ordenamiento.js";

// TABLAS DE BÚSQUEDA: el usuario tipea un número y la tabla devuelve lo que necesito
// Reemplazan un switch o una cadena de if/else: se busca por clave y listo

// Número que elige el usuario -> estado
// Record<number, EstadoTarea> = "claves numéricas, valores de tipo EstadoTarea"
export const ESTADO_POR_OPCION: Record<number, EstadoTarea> = Object.freeze({ 
    1: "Pendiente",   // si el usuario elige 1, el estado es "Pendiente"
    2: "En curso",
    3: "Terminada",
    4: "Cancelada"
})  ;

// Número que elige el usuario -> objeto dificultad
// Acá los valores son OBJETOS, por eso uso "new"
// Como Facil, Media y Dificil son inmutables, compartir la misma instancia no da problemas
export const DIFICULTAD_POR_OPCION: Record<number, Dificultad> = Object.freeze({ 
    1: new Facil(),
    2: new Media(),
    3: new Dificil()
})  ;

// Número que elige el usuario -> criterio de orden
// Acá el valor es una FUNCIÓN: va el nombre solo, SIN paréntesis
// porTitulo es la función; porTitulo() la ejecutaría en ese momento y guardaría su resultado
export const COMPARADOR_POR_OPCION: Record<number, Comparador> = Object.freeze({
    1: porTitulo,        // alfabético
    2: porVencimiento,   // por fecha de vencimiento
    3: porCreacion,      // por fecha de creación
    4: porDificultad     // de fácil a difícil
})  ;