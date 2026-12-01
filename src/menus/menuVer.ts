// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// obtenerTareasParaMostrar usa pipe (saca las eliminadas y ordena)
// filtrarActivas la uso para chequear si hay algo para mostrar
import { obtenerTareasParaMostrar, filtrarActivas } from "../funcional/gestionTareas.js";
// pedirOpcion pide un número y devuelve lo que hay en la tabla para ese número
import { pedirOpcion } from "./prompts.js";
// Tabla: número elegido -> función de orden (porTitulo, porVencimiento, porCreacion, porDificultad)
import { COMPARADOR_POR_OPCION } from "./opciones.js";
// Muestra la lista numerada y devuelve la tarea elegida (o null si eligió 0)
import { elegirTarea } from "./listado.js";
// Devuelve el texto del detalle completo (ahí se ven las estrellas y la última edición)
import { formatearDetalle } from "./formato.js";

// Muestra las tareas activas ordenadas y deja ver el detalle de una
// Devuelve void (nada) porque ver NO cambia las tareas: index.ts no tiene que reasignar ni guardar
export const ejecutarMenuVer = (tareas: readonly Tarea[]): void => {
    console.log("\n=== VER TAREAS ==="); // "\n" deja una línea en blanco antes del título

    // filtrarActivas devuelve solo las tareas no eliminadas
    // Si esa lista queda vacía, no hay nada para mostrar
    // Lo chequeo ANTES de preguntar el orden: no tiene sentido pedirlo si no hay nada para ordenar
    if (filtrarActivas(tareas).length === 0) {
        console.log("No hay tareas para mostrar.");
        return; // termina la función acá
    }

    // pedirOpcion devuelve la FUNCIÓN guardada en la tabla (porTitulo, porDificultad...), no un número
    // El menú no sabe cómo se ordena: solo elige cuál criterio aplicar (bonus 1 de ALA 1)
    const comparador = pedirOpcion(
        "Ordenar por (1 Título, 2 Vencimiento, 3 Creación, 4 Dificultad): ",
        COMPARADOR_POR_OPCION
    );

    // pipe por dentro: primero filtrarActivas, después ordenarTareas con el comparador elegido
    const ordenadas = obtenerTareasParaMostrar(tareas, comparador);

    // Importante: elijo sobre "ordenadas", no sobre "tareas"
    // El número que ve el usuario es la posición en la lista que se le mostró
    const elegida = elegirTarea(ordenadas);

    // elegida puede ser null (eligió 0): TypeScript no me deja usarla sin comprobar antes
    if (elegida !== null) {
        // El console.log va acá: formatearDetalle solo DEVUELVE el texto, no lo imprime
        console.log("\n" + formatearDetalle(elegida));
    }
};