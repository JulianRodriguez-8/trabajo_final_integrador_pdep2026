import { randomUUID } from "node:crypto"; // genera el id: es lo único impuro de este archivo

import { Tarea } from "../dominio/Tarea.js"; 
import { pipe } from "./composicion.js";
import { ordenarTareas } from "./ordenamiento.js";    
import type { Comparador } from "./ordenamiento.js";  
import type { DatosTarea, CambiosTarea, EstadoTarea } from "../dominio/Tipos.js"; 


// Lo que devuelve agregarTarea: dos cosas juntas en un objeto
export interface ResultadoAgregar {
    tareaCreada: Tarea; 
    listaActualizada: readonly Tarea[]; 
}



export const agregarTarea = (
    tareas: readonly Tarea[], 
    datos: Omit<DatosTarea, "id" | "creacion" | "ultimaEdicion">, // sin esos 3 campos
    ahora: Date 
): ResultadoAgregar => {
    const id = randomUUID(); // Único punto impuro: genera el id acá 
    const tareaCreada = new Tarea({
        ...datos, 
        id, // 
        creacion: ahora, 
        ultimaEdicion: ahora 
    });
    return {
        tareaCreada, // Forma corta de tareaCreada: tareaCreada
        listaActualizada: [...tareas, tareaCreada] // copia, suma la nueva
    };
};


 //marca la tarea como eliminada, no la saca de la lista
export const eliminarTarea = (
    tareas: readonly Tarea[], 
    id: string, 
    ahora: Date 
): readonly Tarea[] => 
    tareas.map(tarea => // map devuelve una lista nueva de la misma longitud
        tarea.id === id 
            ? tarea.marcarEliminada(ahora) // copia marcada como eliminada
            : tarea // queda igual
    );

   export const editarTarea = (
    tareas: readonly Tarea[], 
    id: string,
    cambios: CambiosTarea, 
    ahora: Date 
): readonly Tarea[] =>
    tareas.map(tarea => 
        tarea.id === id 
            ? tarea.actualizar(cambios, ahora)//la propia Tarea decide cómo aplicar los cambios
            : tarea 
    );

  export const filtrarActivas = (
    tareas: readonly Tarea[] 
): readonly Tarea[] => 
    tareas.filter( // recorre la lista y devuelve una NUEVA
        tarea => tarea.estaActiva() 
    );


export const obtenerTareasParaMostrar = (
    tareas: readonly Tarea[],            // todas las tareas, incluidas las eliminadas
    comparador: Comparador               // el criterio de orden (porTitulo, porDificultad...)
): readonly Tarea[] =>
    pipe(                                // pipe encadena los pasos, de arriba hacia abajo
        tareas,
        filtrarActivas,                                        
        lista => ordenarTareas(lista, comparador) 
    );

    
   
export const buscarPorTitulo = (
    tareas: readonly Tarea[], 
    texto: string            
): readonly Tarea[] =>        
    tareas.filter(tarea =>   
        tarea.titulo
            .toLowerCase()                 // paso a min
            .includes(texto.toLowerCase()) //  pregunto si contiene el texto (también en min)
    );


export const filtrarPorEstado = (
    tareas: readonly Tarea[], 
    estado: EstadoTarea       // no es un string libre: solo vale uno de los 4 estados
): readonly Tarea[] =>        
    tareas.filter(tarea =>    
        tarea.estado === estado 
    );