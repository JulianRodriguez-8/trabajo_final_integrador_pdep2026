import { Tarea } from "./dominio/Tarea.js";                          // la clase, para crear una tarea con "new"
import { Dificil } from "./dominio/dificultad/Dificil.js";           // una dificultad concreta
import { tareaAJson, jsonATarea } from "./persistencia/serializacion.js"; // los dos traductores

const fecha = new Date("2026-11-29T00:00:00Z");                      // fecha fija: así el resultado es predecible
const original = new Tarea({
    id: "1",
    titulo: "A",
    dificultad: new Dificil(),
    creacion: fecha,
    ultimaEdicion: fecha
});

const texto = JSON.stringify(tareaAJson(original));                  // Tarea -> texto (lo que iría al archivo)
console.log(texto);                                                  // mirá cómo quedó

const vuelta = jsonATarea(JSON.parse(texto));                        // texto -> Tarea de nuevo
console.log(vuelta.dificultad.comparar(original.dificultad));        // misma dificultad: tiene que dar 0
console.log(vuelta.creacion instanceof Date);                        // volvió a ser un Date: tiene que dar true
console.log(vuelta.creacion.getTime() === original.creacion.getTime()); // misma fecha: tiene que dar true