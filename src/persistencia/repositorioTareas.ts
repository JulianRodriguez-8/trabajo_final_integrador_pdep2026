// readFile y writeFile: leer y escribir archivos. 
import { readFile, writeFile } from "node:fs/promises";

import type { Tarea } from "../dominio/Tarea.js";

import { tareaAJson, jsonATarea } from "./serializacion.js";

import type { TareaJSON } from "./serializacion.js";



export const guardarTareas = async (ruta: string, tareas: readonly Tarea[]): Promise<void> => {
    // Paso 1: convierto cada Tarea en su forma de archivo 
    const datos = tareas.map(tarea => tareaAJson(tarea));
    // Paso 2: convierto esa lista en UN texto JSON
    // null = no filtro nada; 2 = sangría 
    const texto = JSON.stringify(datos, null, 2);
  
    await writeFile(ruta, texto, "utf-8");
};


export const cargarTareas = async (ruta: string): Promise<readonly Tarea[]> => {
    try { 
        // sin await tendría la promesa y no el contenido
        const texto = await readFile(ruta, "utf-8");
        // convierto el texto en una lista de objetos simples
        const datos: TareaJSON[] = JSON.parse(texto);
        //convierto cada objeto simple en una Tarea
        return datos.map(json => jsonATarea(json));
    } catch (error) { // le dice a TypeScript que este error tiene la propiedad "code"
        if ((error as NodeJS.ErrnoException).code === "ENOENT") {
            return []; // empiezo con una lista vacía
        }
        throw error; //lo vuelvo a lanzar
    }
};