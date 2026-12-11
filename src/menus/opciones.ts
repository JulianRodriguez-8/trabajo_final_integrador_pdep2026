import type { EstadoTarea } from "../dominio/Tipos.js";                // import type: desaparecen al compilar
import type { Dificultad } from "../dominio/dificultad/Dificultad.js";
import type { Comparador } from "../funcional/ordenamiento.js";
import { Facil } from "../dominio/dificultad/Facil.js";                // import normal: se usan en ejecución
import { Media } from "../dominio/dificultad/Media.js";
import { Dificil } from "../dominio/dificultad/Dificil.js";
import { porTitulo, porVencimiento, porCreacion, porDificultad } from "../funcional/ordenamiento.js";

// Tablas de búsqueda: el usuario tipea un número y la tabla devuelve el valor (reemplazan un switch)
// Object.freeze: nadie puede agregar ni cambiar opciones en ejecución (es superficial: congela la tabla, no lo de adentro)

// número -> estado
// Record<number, EstadoTarea> = claves numéricas, valores de tipo EstadoTarea
export const ESTADO_POR_OPCION: Record<number, EstadoTarea> = Object.freeze({
    1: "Pendiente",
    2: "En curso",
    3: "Terminada",
    4: "Cancelada"
});

// número -> objeto dificultad (valores con "new")
// Se comparte la misma instancia: es inmutable, no hay problema
export const DIFICULTAD_POR_OPCION: Record<number, Dificultad> = Object.freeze({
    1: new Facil(),
    2: new Media(),
    3: new Dificil()
});

// número -> función de orden: va el nombre SIN paréntesis (porTitulo() la ejecutaría ya)
export const COMPARADOR_POR_OPCION: Record<number, Comparador> = Object.freeze({
    1: porTitulo,
    2: porVencimiento,
    3: porCreacion,
    4: porDificultad
});