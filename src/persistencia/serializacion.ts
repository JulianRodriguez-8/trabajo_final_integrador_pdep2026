// Importo la clase Tarea como valor normal, porque acá la uso con "new" para reconstruir tareas
import { Tarea } from "../dominio/Tarea.js";
// Importo el tipo de los estados, solo como tipo (desaparece al compilar)
import type { EstadoTarea } from "../dominio/Tipos.js";
// Importo el molde de dificultad solo como tipo, para declarar la tabla de abajo
import type { Dificultad } from "../dominio/dificultad/Dificultad.js";
// Importo las tres dificultades como valores normales, porque las uso con "new"
import { Facil } from "../dominio/dificultad/Facil.js";
import { Media } from "../dominio/dificultad/Media.js";
import { Dificil } from "../dominio/dificultad/Dificil.js";

// "TareaJSON" describe cómo se ve una tarea DENTRO del archivo
// Solo tiene cosas que JSON entiende: textos, números, true/false, null y listas
export interface TareaJSON {
    id: string;                        // el id ya es texto: pasa igual
    titulo: string;                    // texto
    descripcion: string | null;        // texto o null
    estado: EstadoTarea;               // texto ("Pendiente", "En curso"...)
    vencimiento: string | null;        // texto AAAA-MM-DD o null
    dificultad: string;                // en el archivo se guarda el NOMBRE ("Fácil"), no el objeto
    creacion: string;                  // en el archivo la fecha es un texto, no un Date
    ultimaEdicion: string;             // idem
    eliminada: boolean;                // true/false
    relacionadas: readonly string[];   // lista de ids: ya son texto, viajan sin conversión
}

// Tabla de búsqueda: dado un nombre, devuelve el objeto dificultad que corresponde
// Se usa al LEER el archivo (reemplaza un if/switch largo)
const DIFICULTAD_POR_NOMBRE: Record<string, Dificultad> = {
    "Fácil": new Facil(),       // si el archivo dice "Fácil", uso este objeto
    "Media": new Media(),       // si dice "Media", este
    "Difícil": new Dificil()    // si dice "Difícil", este
};

// GUARDAR: convierte una Tarea en un objeto simple que JSON sí sabe guardar
export const tareaAJson = (tarea: Tarea): TareaJSON => ({
    id: tarea.id,                                  // texto: pasa igual
    titulo: tarea.titulo,                          // texto: pasa igual
    descripcion: tarea.descripcion,                // texto o null: pasa igual
    estado: tarea.estado,                          // texto: pasa igual
    vencimiento: tarea.vencimiento,                // texto o null: pasa igual
    dificultad: tarea.dificultad.nombre,           // objeto -> solo su nombre (texto)
    creacion: tarea.creacion.toISOString(),        // Date -> texto, ej: "2026-11-29T00:00:00.000Z"
    ultimaEdicion: tarea.ultimaEdicion.toISOString(), // idem
    eliminada: tarea.eliminada,                    // true/false: pasa igual
    relacionadas: tarea.relacionadas               // lista de textos: pasa igual
});

// LEER: reconstruye una Tarea de verdad a partir de lo que vino del archivo
export const jsonATarea = (json: TareaJSON): Tarea =>
    new Tarea({
        id: json.id,                                        // texto: pasa igual
        titulo: json.titulo,                                // texto: pasa igual
        descripcion: json.descripcion,                      // texto o null: pasa igual
        estado: json.estado,                                // texto: pasa igual
        vencimiento: json.vencimiento,                      // texto o null: pasa igual
        dificultad: DIFICULTAD_POR_NOMBRE[json.dificultad], // nombre -> objeto (lo busco en la tabla)
        creacion: new Date(json.creacion),                  // texto -> Date nuevo
        ultimaEdicion: new Date(json.ultimaEdicion),        // texto -> Date nuevo
        eliminada: json.eliminada,                          // true/false: pasa igual
        relacionadas: json.relacionadas                     // lista de textos: pasa igual
    });