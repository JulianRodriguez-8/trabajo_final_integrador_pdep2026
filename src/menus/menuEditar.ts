// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "../dominio/Tarea.js";
// CambiosTarea solo como TIPO: los campos que se pueden editar, todos opcionales
import type { CambiosTarea } from "../dominio/Tipos.js";
// editarTarea cambia una tarea de la lista; filtrarActivas saca las eliminadas
import { editarTarea, filtrarActivas } from "../funcional/gestionTareas.js";
// Las REGLAS de validación (negocio): este menú solo las pasa a los prompts
import { tituloValido, descripcionValida } from "../validaciones/validaciones.js";
// Los dos pedidos "opcionales": Enter (o 0) significa "dejar como está" y devuelven null
import { pedirTextoOpcional, pedirOpcionOpcional, esVencimientoValido } from "./prompts.js";
// Tablas: número elegido -> estado / objeto dificultad
import { ESTADO_POR_OPCION, DIFICULTAD_POR_OPCION } from "./opciones.js";
// Muestra la lista numerada y devuelve la tarea elegida (o null si eligió 0)
import { elegirTarea } from "./listado.js";
// Devuelve el texto del detalle completo de una tarea
import { formatearDetalle } from "./formato.js";

// Pide los cambios de una tarea y devuelve la lista con esa tarea actualizada
// Devuelve la lista (y no void) porque editar SÍ cambia las tareas: index.ts la reemplaza y la guarda
export const ejecutarMenuEditar = (tareas: readonly Tarea[]): readonly Tarea[] => {
    console.log("\n=== EDITAR TAREA ===");

    // Las activas son las únicas que se pueden elegir para editar
    const activas = filtrarActivas(tareas);
    if (activas.length === 0) {
        console.log("No hay tareas para editar.");
        return tareas; // devuelvo la MISMA lista: no cambió nada
    }

    // El usuario elige por posición en la lista de activas; nunca tipea el UUID
    const elegida = elegirTarea(activas);
    if (elegida === null) {
        return tareas; // eligió 0 (volver): nada cambia
    }

    // Muestro cómo está hoy la tarea, para que el usuario vea qué va a cambiar
    console.log("\n" + formatearDetalle(elegida));
    console.log("Enter (o 0 en las opciones) deja el campo como está.");

    // Cada pedido devuelve el valor nuevo, o null si el usuario no quiso cambiarlo
    const titulo = pedirTextoOpcional(
        "Nuevo título (Enter para no cambiarlo): ",
        tituloValido,
        "El título es demasiado largo." // vacío ya no es error acá: significa "no cambiar"
    );
    const descripcion = pedirTextoOpcional(
        "Nueva descripción (Enter para no cambiarla): ",
        descripcionValida,
        "La descripción es demasiado larga."
    );
    const estado = pedirOpcionOpcional(
        "Nuevo estado (1 Pendiente, 2 En curso, 3 Terminada, 4 Cancelada, 0 para no cambiar): ",
        ESTADO_POR_OPCION
    );
    const dificultad = pedirOpcionOpcional(
        "Nueva dificultad (1 Fácil ★☆☆, 2 Media ★★☆, 3 Difícil ★★★, 0 para no cambiar): ",
        DIFICULTAD_POR_OPCION
    );
    const vencimiento = pedirTextoOpcional(
        "Nuevo vencimiento AAAA-MM-DD (Enter para no cambiarlo): ",
        esVencimientoValido, // CAMBIÓ: antes era esFechaValida
        "Fecha inválida o ya pasada. Usá AAAA-MM-DD desde hoy en adelante, ej: 2026-12-31."
    );

    // Armo un objeto SOLO con lo que el usuario decidió cambiar
    // Empieza vacío: CambiosTarea tiene todos los campos opcionales, así que {} es válido
    const cambios: CambiosTarea = {};
    // Dentro de cada if, TypeScript sabe que el valor ya NO es null (se llama "narrowing")
    // Asignar propiedades a un objeto local que estoy armando es aceptable acá: es la capa de presentación
    if (titulo !== null) { cambios.titulo = titulo; }
    if (descripcion !== null) { cambios.descripcion = descripcion; }
    if (estado !== null) { cambios.estado = estado; }
    if (dificultad !== null) { cambios.dificultad = dificultad; }
    if (vencimiento !== null) { cambios.vencimiento = vencimiento; }

    // Object.keys devuelve la lista de claves del objeto; si está vacía, no se cambió nada
    if (Object.keys(cambios).length === 0) {
        console.log("No se ingresaron cambios.");
        return tareas; // devuelvo la MISMA lista: no hace falta guardar nada
    }

    // editarTarea recibe TODAS las tareas (no solo las activas): si recibiera solo las activas,
    // devolvería una lista sin las eliminadas y se perdería el historial del soft delete
    // El id sale de "elegida": el usuario eligió por posición y la tarea ya trae su id
    // new Date() se mira ACÁ y recién DESPUÉS de pedir los datos (como en menuAgregar)
    const nuevaLista = editarTarea(tareas, elegida.id, cambios, new Date());

    console.log("Tarea actualizada.");
    return nuevaLista; // lista nueva: la original no se tocó
};