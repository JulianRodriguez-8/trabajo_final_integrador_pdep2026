import { Tarea } from "./dominio/Tarea.js";
import { Dificil } from "./dominio/dificultad/Dificil.js";
import { Media } from "./dominio/dificultad/Media.js";
import { buscarPorTitulo, filtrarPorEstado } from "./funcional/gestionTareas.js";
import { guardarTareas, cargarTareas } from "./persistencia/repositorioTareas.js";

const f = new Date("2026-11-30T00:00:00Z");   // fecha fija

// 1) Estrellas
console.log(new Media().estrellas());          // esperado: ★★☆
console.log(new Dificil().estrellas());        // esperado: ★★★

// 2) Buscar y filtrar
const tareas = [
    new Tarea({ id: "1", titulo: "Comprar PAN", dificultad: new Dificil(), creacion: f, ultimaEdicion: f }),
    new Tarea({ id: "2", titulo: "Estudiar", estado: "Terminada", creacion: f, ultimaEdicion: f })
];
console.log(buscarPorTitulo(tareas, "pan").length);         // esperado: 1
console.log(filtrarPorEstado(tareas, "Terminada").length);  // esperado: 1

// 3) Persistencia: guardar y leer de vuelta
const ruta = "src/persistencia/tareas.json";
await guardarTareas(ruta, tareas);
const leidas = await cargarTareas(ruta);
console.log(leidas.length, leidas[0].titulo);               // esperado: 2 Comprar PAN
console.log(leidas[0].dificultad.nombre);                   // esperado: Difícil
console.log(leidas[0].creacion instanceof Date);            // esperado: true