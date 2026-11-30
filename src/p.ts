import { Tarea } from "./dominio/Tarea.js";
import { Dificil } from "./dominio/dificultad/Dificil.js";
import { tareasVencidas, tareasPrioridadAlta, tareasRelacionadas } from "./logica/reglas.js";

const f = new Date("2026-11-30T00:00:00Z");   // fecha fija
const hoy = "2026-11-30";
const tareas = [
    new Tarea({ id: "1", titulo: "Vencida", vencimiento: "2026-11-01", relacionadas: ["2", "1", "4"], creacion: f, ultimaEdicion: f }),
    new Tarea({ id: "2", titulo: "Dificil", dificultad: new Dificil(), creacion: f, ultimaEdicion: f }),
    new Tarea({ id: "3", titulo: "Terminada vieja", estado: "Terminada", vencimiento: "2026-10-01", creacion: f, ultimaEdicion: f }),
    new Tarea({ id: "4", titulo: "Eliminada", creacion: f, ultimaEdicion: f }).marcarEliminada(f)
];

console.log(tareasVencidas(tareas, hoy).map(t => t.id));           // esperado: [ '1' ]
console.log(tareasPrioridadAlta(tareas, hoy).map(t => t.id));      // esperado: [ '1', '2' ]
console.log(tareasRelacionadas(tareas, tareas[0]).map(t => t.id)); // esperado: [ '2' ]