import type { Tarea } from "../dominio/Tarea.js";
import { obtenerTareasParaMostrar, filtrarActivas } from "../funcional/gestionTareas.js";
import { pedirOpcion } from "./prompts.js";
import { COMPARADOR_POR_OPCION } from "./opciones.js";
import { elegirTarea } from "./listado.js";
import { formatearDetalle } from "./formato.js";

// void: ver no cambia las tareas, index.ts no guarda nada
export const ejecutarMenuVer = (tareas: readonly Tarea[]): void => {
    console.log("\n=== VER TAREAS ===");

    // Se chequea ANTES de preguntar el orden: no tiene sentido ordenar si no hay nada
    if (filtrarActivas(tareas).length === 0) {
        console.log("No hay tareas para mostrar.");
        return;
    }

    // pedirOpcion devuelve la FUNCIÓN de la tabla (porTitulo, porDificultad...), no un número
    // El menú no sabe cómo se ordena: solo elige el criterio
    const comparador = pedirOpcion(
        "Ordenar por (1 Título, 2 Vencimiento, 3 Creación, 4 Dificultad): ",
        COMPARADOR_POR_OPCION
    );

    // Por dentro es un pipe: filtrarActivas y después ordenarTareas con el comparador elegido
    const ordenadas = obtenerTareasParaMostrar(tareas, comparador);

    // Se elige sobre "ordenadas": el número que ve el usuario es la posición en ESA lista
    const elegida = elegirTarea(ordenadas);

    // Puede ser null (eligió 0): TypeScript no deja usarla sin comprobar
    if (elegida !== null) {
        console.log("\n" + formatearDetalle(elegida)); // formatearDetalle solo devuelve el texto
    }
};