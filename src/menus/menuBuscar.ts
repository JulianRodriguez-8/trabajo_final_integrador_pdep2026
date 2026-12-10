// readlineSync: lee lo que el usuario escribe en la terminal (el programa espera hasta el Enter)
import readlineSync from "readline-sync";
// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// Las tres funciones de negocio que uso: sacar eliminadas, buscar por texto y filtrar por estado
import { filtrarActivas, buscarPorTitulo, filtrarPorEstado } from "../funcional/gestionTareas.js";
// pipe: encadena funciones, la salida de una es la entrada de la siguiente
import { pipe } from "../funcional/composicion.js";
// pedirOpcion pide un número y devuelve lo que hay en la tabla para ese número
import { pedirOpcion } from "./prompts.js";
// Tabla: número elegido -> estado ("Pendiente", "En curso", ...)
import { ESTADO_POR_OPCION } from "./opciones.js";
// Muestra la lista numerada y devuelve la tarea elegida (o null si eligió 0)
import { elegirTarea } from "./listado.js";
// Devuelve el texto del detalle completo de una tarea
import { formatearDetalle } from "./formato.js";

// Un "Buscador" es una función que recibe las tareas y devuelve los resultados
// Devuelve null cuando el usuario no quiso buscar (por ejemplo, apretó solo Enter)
type Buscador = (tareas: readonly Tarea[]) => readonly Tarea[] | null;

// BÚSQUEDA 1: pide un texto y devuelve las tareas activas cuyo título lo contiene
const buscarTitulo: Buscador = tareas => {
    // trim() saca los espacios de los extremos: "  pan " pasa a "pan"
    const texto = readlineSync.question("Texto a buscar en el título (Enter para volver): ").trim();
    if (texto === "") {
        return null; // no escribió nada: quiso volver, no es un error
    }
    return pipe(
        tareas,                                  // 1) arranco con todas las tareas
        filtrarActivas,                          // 2) saco las eliminadas (buscarPorTitulo NO lo hace por sí sola)
        lista => buscarPorTitulo(lista, texto)   // 3) busco el texto; la flecha existe porque buscarPorTitulo pide 2 datos y pipe entrega 1
    );
};

// BÚSQUEDA 2: pide un estado y devuelve las tareas activas que tienen ese estado
const buscarEstado: Buscador = tareas => {
    // pedirOpcion repregunta hasta que el número exista en la tabla, así que "estado" siempre es válido
    const estado = pedirOpcion(
        "Estado (1 Pendiente, 2 En curso, 3 Terminada, 4 Cancelada): ",
        ESTADO_POR_OPCION
    );
    return pipe(
        tareas,                                  // 1) arranco con todas
        filtrarActivas,                          // 2) saco las eliminadas
        lista => filtrarPorEstado(lista, estado) // 3) me quedo con las del estado elegido
    );
};

// TABLA DE FUNCIONES: número elegido -> qué búsqueda ejecutar (reemplaza un if/switch)
// El valor es la FUNCIÓN misma, sin paréntesis: todavía no se ejecuta
const BUSCADORES: Record<number, Buscador> = Object.freeze({
    1: buscarTitulo,
    2: buscarEstado
});

// Menú principal de búsqueda
// Devuelve void (nada) porque buscar NO cambia las tareas: index.ts no tiene que reasignar ni guardar
export const ejecutarMenuBuscar = (tareas: readonly Tarea[]): void => {
    console.log("\n=== BUSCAR TAREAS ===");

    // Igual que en menuVer: si no hay tareas activas, no tiene sentido preguntar nada
    if (filtrarActivas(tareas).length === 0) {
        console.log("No hay tareas para buscar.");
        return;
    }

    console.log("1. Por título\n2. Por estado\n0. Volver");
    const opcion = readlineSync.questionInt("Opción: ");

    // CAMBIÓ: antes usaba "in". BUSCADORES[opcion] da la función de esa opción, o undefined si no existe
    // El 0 y cualquier número inválido caen acá y vuelven
    if (BUSCADORES[opcion] === undefined) {
        return;
    }

    // BUSCADORES[opcion] es la función; los paréntesis con (tareas) la EJECUTAN y dan el resultado
    const encontradas =  BUSCADORES[opcion](tareas);

    // El orden de estos dos chequeos importa: TypeScript no deja usar .length si todavía puede ser null
    if (encontradas === null) {
        return; // el usuario canceló la búsqueda
    }
    if (encontradas.length === 0) {
        console.log("No se encontraron tareas.");
        return;
    }

    // Elijo sobre "encontradas": el número que ve el usuario es la posición en ESA lista
    const elegida = elegirTarea(encontradas);

    if (elegida !== null) {
        // El console.log va acá: formatearDetalle solo DEVUELVE el texto
        console.log("\n" + formatearDetalle(elegida));
    }
};