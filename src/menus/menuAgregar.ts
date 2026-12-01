// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// agregarTarea es la función de negocio: genera el id, crea la Tarea y arma la lista nueva
import { agregarTarea } from "../funcional/gestionTareas.js";
// Los cuatro pedidos al usuario (ya validan y repreguntan solos)
import { pedirTitulo, pedirDescripcion, pedirVencimiento, pedirOpcion } from "./prompts.js";
// Las tablas que traducen el número elegido en un estado o en un objeto dificultad
import { ESTADO_POR_OPCION, DIFICULTAD_POR_OPCION } from "./opciones.js";

// Pide los datos de una tarea nueva y devuelve la lista CON la tarea agregada
// Recibe la lista por parámetro y devuelve otra: no modifica la original (aislamiento de datos)
export const ejecutarMenuAgregar = (tareas: readonly Tarea[]): readonly Tarea[] => {
    console.log("\n=== AGREGAR TAREA ==="); // "\n" deja una línea en blanco antes del título

    // Cada pedido ya valida y repregunta si el usuario se equivoca: acá llegan datos confiables
    const titulo = pedirTitulo();             // string, obligatorio
    const descripcion = pedirDescripcion();   // string o null (Enter = null)

    // pedirOpcion recibe la pregunta y la tabla; devuelve el valor de la tabla para el número elegido
    // Con ESTADO_POR_OPCION devuelve un EstadoTarea; con DIFICULTAD_POR_OPCION, un objeto Dificultad
    const estado = pedirOpcion(
        "Estado (1 Pendiente, 2 En curso, 3 Terminada, 4 Cancelada): ",
        ESTADO_POR_OPCION
    );
    const dificultad = pedirOpcion(
        "Dificultad (1 Fácil ★☆☆, 2 Media ★★☆, 3 Difícil ★★★): ",
        DIFICULTAD_POR_OPCION
    );

    const vencimiento = pedirVencimiento();   // string AAAA-MM-DD o null (Enter = null)

    const resultado = agregarTarea(
        tareas, // la lista actual
        // Forma corta: { titulo } equivale a { titulo: titulo }
        // No paso id ni fechas: las pone agregarTarea (por eso su tipo los saca con Omit)
        { titulo, descripcion, estado, dificultad, vencimiento },
        // El reloj se mira ACÁ y recién DESPUÉS de pedir los datos:
        // si lo mirara al principio, la fecha de creación sería de cuando el usuario empezó a tipear
        new Date()
    );

    // tareaCreada sirve para mostrar el id (el usuario lo ve, pero no lo tipea)
    console.log(`Tarea agregada. ID: ${resultado.tareaCreada.id}`);

    // listaActualizada es la lista nueva: index.ts decide qué hacer con ella (reemplazar y guardar)
    return resultado.listaActualizada;
};