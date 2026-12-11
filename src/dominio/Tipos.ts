import type { Dificultad } from "./dificultad/Dificultad.js"; 
export type EstadoTarea = "Pendiente" | "En curso" | "Terminada" | "Cancelada"; 
export type DificultadTarea = "Fácil" | "Media" | "Difícil"; 
// Lo que se puede editar: Pick elige los campos y Partial los hace opcionales
export type CambiosTarea = Partial<
        Pick<DatosTarea, "titulo" | "descripcion" | "estado" | "vencimiento" | "dificultad">
>;

// Formulario que recibe el constructor de Tarea
export interface DatosTarea { 
    id: string; // lo crea agregarTarea con RandomUUID
    titulo: string; 
    descripcion?: string | null;
    estado?: EstadoTarea; // Estado opcional; si falta es"Pendiente"
    vencimiento?: string | null; 
    dificultad?: Dificultad;   // objeto, si falta falta es "Fácil"
    creacion: Date;
	ultimaEdicion: Date;
    eliminada?: boolean; // logica, true= eliminada pero no borrada 
}