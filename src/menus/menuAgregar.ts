import type { Tarea } from "../dominio/Tarea.js";                // import type: solo se usa como tipo
import { agregarTarea } from "../funcional/gestionTareas.js";   // la lógica de negocio vive en funcional/
import { pedirTitulo, pedirDescripcion, pedirVencimiento, pedirOpcion } from "./prompts.js";
import { ESTADO_POR_OPCION, DIFICULTAD_POR_OPCION } from "./opciones.js";

// Pide los datos y devuelve la lista CON la tarea nueva (no modifica la original)
export const ejecutarMenuAgregar = (tareas: readonly Tarea[]): readonly Tarea[] => {
    console.log("\n=== AGREGAR TAREA ==="); // "\n" deja una línea en blanco antes

    // Cada pedir... valida y repregunta solo: acá llegan datos confiables
    const titulo = pedirTitulo();
    const descripcion = pedirDescripcion();   // string o null (Enter = null)

    // pedirOpcion devuelve lo que la tabla tiene para el número elegido
    const estado = pedirOpcion(
        "Estado (1 Pendiente, 2 En curso, 3 Terminada, 4 Cancelada): ",
        ESTADO_POR_OPCION                      // devuelve un EstadoTarea
    );
    const dificultad = pedirOpcion(
        "Dificultad (1 Fácil ★☆☆, 2 Media ★★☆, 3 Difícil ★★★): ",
        DIFICULTAD_POR_OPCION                  // devuelve un objeto Dificultad
    );

    const vencimiento = pedirVencimiento();   // "AAAA-MM-DD" o null

    const resultado = agregarTarea(
        tareas,
        // { titulo } es lo mismo que { titulo: titulo }
        // Sin id ni fechas: las pone agregarTarea (por eso su tipo usa Omit)
        { titulo, descripcion, estado, dificultad, vencimiento },
        new Date() // el reloj se lee acá, después de pedir todo: así la creación es el momento de guardar
    );

    console.log(`Tarea agregada. ID: ${resultado.tareaCreada.id}`); // el id se muestra, el usuario no lo escribe

    return resultado.listaActualizada; // index.ts decide qué hacer: reemplazar y guardar
};