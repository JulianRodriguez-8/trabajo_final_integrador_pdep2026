// readFile y writeFile: leer y escribir archivos. Vienen de "fs/promises" (la versión con promesas, para usar await)
import { readFile, writeFile } from "node:fs/promises";
// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// Los dos traductores que escribimos en serializacion.ts (son valores normales, los llamo como funciones)
import { tareaAJson, jsonATarea } from "./serializacion.js";
// TareaJSON solo como TIPO: describe cómo se ve una tarea dentro del archivo
import type { TareaJSON } from "./serializacion.js";

// GUARDAR: escribe todas las tareas en el archivo
// "async" = esta función tiene esperas adentro, por eso devuelve una promesa
// Promise<void> = "te prometo avisarte cuando termine, pero no te devuelvo ningún dato"
// La ruta llega por PARÁMETRO (no hay variable global): quien llama decide dónde está el archivo
export const guardarTareas = async (ruta: string, tareas: readonly Tarea[]): Promise<void> => {
    // Paso 1: convierto cada Tarea en su forma de archivo (fechas a texto, dificultad a su nombre)
    const datos = tareas.map(tarea => tareaAJson(tarea));
    // Paso 2: convierto esa lista en UN texto JSON
    // null = no filtro nada; 2 = sangría de 2 espacios, así el archivo queda legible para humanos
    const texto = JSON.stringify(datos, null, 2);
    // Paso 3: escribo el texto en el archivo (si existía, lo reemplaza entero)
    // "await" = espero a que termine de escribir antes de seguir
    await writeFile(ruta, texto, "utf-8");
};

// CARGAR: lee el archivo y devuelve las tareas
// Promise<readonly Tarea[]> = "te prometo una lista de tareas de solo lectura, todavía no la tengo"
export const cargarTareas = async (ruta: string): Promise<readonly Tarea[]> => {
    try { // "intento" hacer esto; si algo falla, salto al catch
        // Paso 1: leo el archivo como TEXTO. Sin "await" tendría la promesa y no el contenido
        const texto = await readFile(ruta, "utf-8");
        // Paso 2: convierto el texto en una lista de objetos simples (todavía NO son Tarea)
        const datos: TareaJSON[] = JSON.parse(texto);
        // Paso 3: convierto cada objeto simple en una Tarea de verdad (fechas a Date, dificultad a objeto)
        return datos.map(json => jsonATarea(json));
    } catch (error) { // algo falló: el archivo no existe, o el JSON está roto
        // Un archivo inexistente da un error con code "ENOENT" (Error NO ENTry: no existe)
        // "as NodeJS.ErrnoException" le dice a TypeScript que este error tiene la propiedad "code"
        if ((error as NodeJS.ErrnoException).code === "ENOENT") {
            return []; // es la primera vez que se usa el programa: empiezo con una lista vacía
        }
        throw error; // cualquier OTRO problema (JSON corrupto, sin permisos) lo vuelvo a lanzar, no lo tapo
    }
};