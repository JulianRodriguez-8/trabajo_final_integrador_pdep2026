// readlineSync: librería para leer lo que el usuario escribe en la terminal
// Es síncrona: el programa se queda esperando hasta que el usuario aprieta Enter
import readlineSync from "readline-sync";
// Las REGLAS de validación viven en validaciones/ (negocio). Acá solo las uso para decidir si repregunto
import { tituloValido, descripcionValida, esFechaValida, esFechaNoPasada } from "../validaciones/validaciones.js";

// Convierte un texto vacío en null: las tareas guardan null cuando falta un dato opcional
// Existe para no repetir este ternario en varios lados
const aNullSiVacio = (texto: string): string | null =>
    texto === "" ? null : texto; // si no escribió nada devuelve null; si no, el mismo texto

// BASE: pregunta una y otra vez hasta que el texto cumpla la regla que le pasen
// Es la única que tiene el bucle de texto: las demás la reutilizan (así no se duplica código)
const pedirTextoValido = (
    pregunta: string,                         // lo que se le muestra al usuario
    esValido: (texto: string) => boolean,     // la regla: es un casillero que se llena con una función
    mensajeError: string                      // qué decirle si se equivocó
): string => {
    // while (true) repite para siempre, pero el return de adentro corta la función cuando el texto es válido
    // Es un bucle imperativo a propósito: leer del teclado es impuro y es parte de la capa estructurada
    while (true) {
        // question() muestra la pregunta y devuelve lo que escribió; trim() saca los espacios de los extremos
        // Lo limpio acá UNA vez, así todas las reglas y todos los resultados reciben el texto ya limpio
        const texto = readlineSync.question(pregunta).trim();
        if (esValido(texto)) {   // ¿cumple la regla?
            return texto;        // sí: devuelvo el texto y termina la función (no hace falta break)
        }
        console.log(mensajeError); // no: aviso el error y el while da otra vuelta
    }
};

// Igual que la base, pero dejar el campo vacío (Enter) es válido y devuelve null
// Sirve para campos opcionales y para "no cambiar" al editar
export const pedirTextoOpcional = (
    pregunta: string,                         // lo que se le muestra al usuario
    esValido: (texto: string) => boolean,     // la regla que se aplica SOLO si escribió algo
    mensajeError: string                      // qué decirle si se equivocó
): string | null =>
    aNullSiVacio(                             // si quedó vacío, lo convierto en null
        pedirTextoValido(
            pregunta,
            // la regla es una flecha: "vacío O cumple la regla de verdad"
            // así Enter siempre pasa, y cualquier otra cosa se valida como siempre
            texto => texto === "" || esValido(texto),
            mensajeError
        )
    );

// Pide el título: obligatorio y de largo razonable
export const pedirTitulo = (): string =>
    pedirTextoValido(
        "Título: ",
        tituloValido, // la función SIN paréntesis: se pasa la regla, no su resultado
        "El título no puede estar vacío ni ser demasiado largo." // sin números escritos: si el límite cambia, el mensaje sigue siendo cierto
    );

// Pide la descripción: opcional (si aprieta solo Enter, queda null)
export const pedirDescripcion = (): string | null =>
    pedirTextoOpcional(
        "Descripción (Enter para dejarla vacía): ",
        descripcionValida,
        "La descripción es demasiado larga."
    );



// Fecha de hoy en AAAA-MM-DD con la hora de TU compu (no la de UTC, que en Argentina cambia de día a las 21)
// "sv-SE" (sueco) escribe las fechas justo en ese formato
const hoyLocal = (): string => new Date().toLocaleDateString("sv-SE");

// Vencimiento válido = fecha real Y que no sea anterior a hoy
// El reloj se lee acá (capa de menús) y se le pasa a la regla pura por parámetro
export const esVencimientoValido = (texto: string): boolean =>
    esFechaValida(texto) && esFechaNoPasada(texto, hoyLocal());




export const pedirVencimiento = (): string | null =>
    pedirTextoOpcional(
        "Vencimiento AAAA-MM-DD (Enter si no tiene): ",
        esVencimientoValido, // CAMBIÓ: antes era esFechaValida
        "Fecha inválida o ya pasada. Usá AAAA-MM-DD desde hoy en adelante, ej: 2026-12-31."
    );

// Pide un número y devuelve lo que hay en la tabla para ese número (estado, dificultad, comparador...)
// <T> es el comodín de tipo (como en pipe): una sola función sirve para todas las tablas
export const pedirOpcion = <T>(pregunta: string, opciones: Record<number, T>): T => {
    while (true) {
        // questionInt() ya repite sola la pregunta si el usuario escribe algo que no es un número entero
        const opcion = readlineSync.questionInt(pregunta);
        // CAMBIÓ: antes usaba "in". Ahora busco el valor en la tabla; si esa clave no existe, da undefined
        // Comprobarlo evita que un 9 devuelva undefined sin avisar
        if (opciones[opcion] !== undefined) {
            return opciones[opcion]; // la opción existe: devuelvo lo que hay en la tabla
        }
        console.log("Opción inválida. Probá de nuevo."); // no existe: aviso y repito
    }
};

// Igual que pedirOpcion, pero el 0 significa "no cambiar" y devuelve null
// T | null = "o el valor de la tabla, o nada"
export const pedirOpcionOpcional = <T>(pregunta: string, opciones: Record<number, T>): T | null => {
    while (true) {
        const opcion = readlineSync.questionInt(pregunta);
        if (opcion === 0) {
            return null; // eligió "no cambiar": no es un error, es una respuesta normal
        }
        // CAMBIÓ: antes usaba "in". Misma comprobación que en pedirOpcion
        if (opciones[opcion] !== undefined) {
            return opciones[opcion]; // la opción existe: devuelvo su valor
        }
        console.log("Opción inválida. Probá de nuevo."); // ni 0 ni una clave de la tabla: aviso y repito
    }
};