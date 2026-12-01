import { porTitulo } from "./funcional/ordenamiento.js";
import { ESTADO_POR_OPCION, DIFICULTAD_POR_OPCION, COMPARADOR_POR_OPCION } from "./menus/opciones.js";

console.log(ESTADO_POR_OPCION[2]);                    // esperado: En curso
console.log(DIFICULTAD_POR_OPCION[3].estrellas());    // esperado: ★★★
console.log(COMPARADOR_POR_OPCION[1] === porTitulo);  // esperado: true
console.log(7 in ESTADO_POR_OPCION);                  // esperado: false