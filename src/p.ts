import { Tarea } from "./dominio/Tarea.js";
import { Media } from "./dominio/dificultad/Media.js";
import { formatearResumen, formatearDetalle, formatearEstadistica } from "./menus/formato.js";

const f = new Date("2026-11-30T00:00:00Z");
const t = new Tarea({ id: "1", titulo: "Comprar pan", dificultad: new Media(), creacion: f, ultimaEdicion: f });

console.log(formatearResumen(t, 1));
console.log(formatearDetalle(t));
console.log(formatearEstadistica({ categoria: "Pendiente", cantidad: 1, porcentaje: 33.333 }));