// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// ItemEstadistica solo como TIPO: es el renglón { categoria, cantidad, porcentaje } de estadisticas.ts
import type { ItemEstadistica } from "../funcional/estadisticas.js";

// Texto que se muestra cuando una tarea no tiene relacionadas
const SIN_RELACIONADAS = "Ninguna";

// UNA línea por tarea, para los listados. Ej: "1. Comprar pan | Pendiente | ★★☆"
// "posicion" es el número que se le muestra al usuario en la lista (lo pone el menú)
export const formatearResumen = (tarea: Tarea, posicion: number): string =>
    // Las comillas invertidas ` ` arman un texto; lo que va dentro de ${ } se reemplaza por su valor
    // estrellas() es el bonus 2: la dificultad mostrada como ★★☆
    `${posicion}. ${tarea.titulo} | ${tarea.estado} | ${tarea.dificultad.estrellas()}`;

// VARIAS líneas, para la pantalla de detalle: muestra todos los campos de la tarea
export const formatearDetalle = (tarea: Tarea): string =>
    [   // armo una lista de líneas y después las uno con saltos de línea
        "=== DETALLE DE TAREA ===",
        `ID: ${tarea.id}`,
        `Título: ${tarea.titulo}`,
        // "??" = si descripcion es null, uso el texto de la derecha
        `Descripción: ${tarea.descripcion ?? "Sin descripción"}`,
        `Estado: ${tarea.estado}`,
        // el nombre y las estrellas juntos: "Media ★★☆"
        `Dificultad: ${tarea.dificultad.nombre} ${tarea.dificultad.estrellas()}`,
        `Vencimiento: ${tarea.vencimiento ?? "Sin vencimiento"}`,
        // toLocaleString("es-AR") convierte el Date en un texto legible, con formato argentino
        `Creada el: ${tarea.creacion.toLocaleString("es-AR")}`,
        // bonus 3: la última edición se muestra acá
        `Última edición: ${tarea.ultimaEdicion.toLocaleString("es-AR")}`,
        // si la lista de ids está vacía muestro "Ninguna"; si no, los ids separados por coma
        `Relacionadas: ${tarea.relacionadas.length === 0 ? SIN_RELACIONADAS : tarea.relacionadas.join(", ")}`
    ].join("\n"); // join("\n") pega todas las líneas, una debajo de otra

// UNA línea por renglón de estadística. Ej: "Pendiente: 2 (50.0%)"
export const formatearEstadistica = (item: ItemEstadistica): string =>
    // toFixed(1) redondea a 1 decimal y devuelve TEXTO: 33.333... pasa a "33.3"
    // Redondear es presentación, por eso se hace acá y no en estadisticas.ts
    `${item.categoria}: ${item.cantidad} (${item.porcentaje.toFixed(1)}%)`;