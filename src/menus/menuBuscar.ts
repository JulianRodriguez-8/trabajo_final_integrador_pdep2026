import readlineSync from "readline-sync";
import type { Tarea } from "../dominio/Tarea.js";
import { filtrarActivas, buscarPorTitulo, filtrarPorEstado } from "../funcional/gestionTareas.js";
import { pipe } from "../funcional/composicion.js";
import { pedirOpcion } from "./prompts.js";
import { ESTADO_POR_OPCION } from "./opciones.js";
import { elegirTarea } from "./listado.js";
import { formatearDetalle } from "./formato.js";

// Buscador: recibe las tareas y devuelve los resultados, o null si el usuario canceló
type Buscador = (tareas: readonly Tarea[]) => readonly Tarea[] | null;

// Búsqueda 1: tareas activas cuyo título contiene el texto
const buscarTitulo: Buscador = tareas => {
    const texto = readlineSync.question("Texto a buscar en el título (Enter para volver): ").trim();
    if (texto === "") {
        return null; // Enter = volver, no es un error
    }
    return pipe(
        tareas,
        filtrarActivas,                         // buscarPorTitulo no saca las eliminadas, lo hace este paso
        lista => buscarPorTitulo(lista, texto)  // flecha: buscarPorTitulo pide 2 datos y pipe entrega 1
    );
};

// Búsqueda 2: tareas activas con el estado elegido
const buscarEstado: Buscador = tareas => {
    const estado = pedirOpcion( // repregunta hasta que el número exista: "estado" siempre es válido
        "Estado (1 Pendiente, 2 En curso, 3 Terminada, 4 Cancelada): ",
        ESTADO_POR_OPCION
    );
    return pipe(
        tareas,
        filtrarActivas,
        lista => filtrarPorEstado(lista, estado)
    );
};

// Tabla: número -> búsqueda a ejecutar (reemplaza un switch)
// Va la función sin paréntesis: todavía no se ejecuta. freeze: no se puede agregar ni pisar una búsqueda
const BUSCADORES: Record<number, Buscador> = Object.freeze({
    1: buscarTitulo,
    2: buscarEstado
});

// Devuelve void: buscar no cambia las tareas, así que index.ts no guarda nada
export const ejecutarMenuBuscar = (tareas: readonly Tarea[]): void => {
    console.log("\n=== BUSCAR TAREAS ===");

    if (filtrarActivas(tareas).length === 0) {
        console.log("No hay tareas para buscar.");
        return;
    }

    console.log("1. Por título\n2. Por estado\n0. Volver");
    const opcion = readlineSync.questionInt("Opción: ");

    // Si no hay función para ese número (el 0 o uno inválido), vuelve
    if (BUSCADORES[opcion] === undefined) {
        return;
    }

    const encontradas = BUSCADORES[opcion](tareas); // los paréntesis EJECUTAN la función elegida

    // Primero null: TypeScript no deja usar .length si todavía puede ser null
    if (encontradas === null) {
        return;
    }
    if (encontradas.length === 0) {
        console.log("No se encontraron tareas.");
        return;
    }

    // Se elige sobre "encontradas": el número que ve el usuario es la posición en ESA lista
    const elegida = elegirTarea(encontradas);

    if (elegida !== null) {
        console.log("\n" + formatearDetalle(elegida)); // formatearDetalle solo devuelve el texto, imprime el menú
    }
};