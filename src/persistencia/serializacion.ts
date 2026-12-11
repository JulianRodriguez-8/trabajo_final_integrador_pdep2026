
import { Tarea } from "../dominio/Tarea.js";

import type { EstadoTarea } from "../dominio/Tipos.js";

import type { Dificultad } from "../dominio/dificultad/Dificultad.js";

import { Facil } from "../dominio/dificultad/Facil.js";
import { Media } from "../dominio/dificultad/Media.js";
import { Dificil } from "../dominio/dificultad/Dificil.js";


// Solo tiene cosas que JSON entiende
export interface TareaJSON {
    id: string;                        
    titulo: string;                    
    descripcion: string | null;        
    estado: EstadoTarea;               
    vencimiento: string | null;        
    dificultad: string;                // se guarda el NOMBRE  no el objeto
    creacion: string;                  // texto, no un Date
    ultimaEdicion: string;             
    eliminada: boolean;               
    
}

// Tabla de búsqueda

const DIFICULTAD_POR_NOMBRE: Record<string, Dificultad> = Object.freeze({ 
    "Fácil": new Facil(),       
    "Media": new Media(),       
    "Difícil": new Dificil()    
});


export const tareaAJson = (tarea: Tarea): TareaJSON => ({
    id: tarea.id,                                  
    titulo: tarea.titulo,                        
    descripcion: tarea.descripcion,                
    estado: tarea.estado,                        
    vencimiento: tarea.vencimiento,                
    dificultad: tarea.dificultad.nombre,           // objeto, solo su nombre
    creacion: tarea.creacion.toISOString(),        
    ultimaEdicion: tarea.ultimaEdicion.toISOString(), 
    eliminada: tarea.eliminada,                    
    
});


export const jsonATarea = (json: TareaJSON): Tarea =>
    new Tarea({
        id: json.id,                                        
        titulo: json.titulo,                               
        descripcion: json.descripcion,                    
        estado: json.estado,                             
        vencimiento: json.vencimiento,                      
        dificultad: DIFICULTAD_POR_NOMBRE[json.dificultad], // nombre -> objeto (lo busco en la tabla)
        creacion: new Date(json.creacion),                 
        ultimaEdicion: new Date(json.ultimaEdicion),      
        eliminada: json.eliminada,                         
        
    });