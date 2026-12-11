import type { Tarea } from "../dominio/Tarea.js";                   // import type: solo se usa como tipo
import type { ItemEstadistica } from "../funcional/estadisticas.js";

// Estas funciones solo arman texto y lo devuelven, no imprimen. Imprimir lo hace el menú.

// Una línea por tarea. Ej: "1. Comprar pan | Pendiente | ★★☆"
// "posicion" es el número que ve el usuario (lo pone el menú)
export const formatearResumen = (tarea: Tarea, posicion: number): string =>
    `${posicion}. ${tarea.titulo} | ${tarea.estado} | ${tarea.dificultad.estrellas()}`; // `${ }` mete valores dentro del texto

// Varias líneas con todos los campos de la tarea
export const formatearDetalle = (tarea: Tarea): string =>
    [
        "=== DETALLE DE TAREA ===",
        `ID: ${tarea.id}`,
        `Título: ${tarea.titulo}`,
        `Descripción: ${tarea.descripcion ?? "Sin descripción"}`, // ?? usa el texto de la derecha si es null
        `Estado: ${tarea.estado}`,
        `Dificultad: ${tarea.dificultad.nombre} ${tarea.dificultad.estrellas()}`,
        `Vencimiento: ${tarea.vencimiento ?? "Sin vencimiento"}`,
        `Creada el: ${tarea.creacion.toLocaleString("es-AR")}`, // fecha legible, en formato argentino
        `Última edición: ${tarea.ultimaEdicion.toLocaleString("es-AR")}`
    ].join("\n"); // join("\n") une las líneas con saltos de línea

// Una línea por renglón de estadística. Ej: "Pendiente: 2 (50.0%)"
export const formatearEstadistica = (item: ItemEstadistica): string =>
    // toFixed(1) redondea a 1 decimal y devuelve texto
    // Redondear es presentación: se hace acá y no en estadisticas.ts
    `${item.categoria}: ${item.cantidad} (${item.porcentaje.toFixed(1)}%)`;