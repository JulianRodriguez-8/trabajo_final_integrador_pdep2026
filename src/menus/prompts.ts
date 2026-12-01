// readlineSync: librería para leer lo que el usuario escribe en la terminal
// Es síncrona: el programa se queda esperando hasta que el usuario aprieta Enter
import readlineSync from "readline-sync";
// Las REGLAS de validación viven en validaciones/ (negocio). Acá solo las uso para decidir si repregunto
import { tituloValido, descripcionValida, esFechaValida } from "../validaciones/validaciones.js";

// Convierte un texto vacío en null: las tareas guardan null cuando falta un dato opcional
// Existe para no repetir este ternario en descripción y en vencimiento
const aNullSiVacio = (texto: string): string | null =>
    texto === "" ? null : texto; // si no escribió nada devuelve null; si no, el mismo texto

// BASE: pregunta una y otra vez hasta que el texto cumpla la regla que le pasen
// Es la única que tiene el bucle: las demás la reutilizan (así no se duplica código)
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

// Pide el título: obligatorio y de largo razonable
export const pedirTitulo = (): string =>
    pedirTextoValido(
        "Título: ",
        tituloValido, // la función SIN paréntesis: se pasa la regla, no su resultado
        "El título no puede estar vacío ni ser demasiado largo." // sin números escritos: si el límite cambia, este mensaje sigue siendo cierto
    );

// Pide la descripción: opcional (si aprieta solo Enter, queda null)
export const pedirDescripcion = (): string | null =>
    aNullSiVacio( // si lo escrito quedó vacío, lo convierto en null
        pedirTextoValido(
            "Descripción (Enter para dejarla vacía): ",
            descripcionValida, // acepta el texto vacío (mide 0), por eso es opcional
            "La descripción es demasiado larga."
        )
    );

// Pide el vencimiento: opcional, pero si lo escribe tiene que ser una fecha real AAAA-MM-DD
export const pedirVencimiento = (): string | null =>
    aNullSiVacio(
        pedirTextoValido(
            "Vencimiento AAAA-MM-DD (Enter si no tiene): ",
            // esFechaValida("") da false, pero acá vacío SÍ vale (es opcional)
            // por eso la regla es una flecha: "vacío O fecha válida"
            texto => texto === "" || esFechaValida(texto),
            "Fecha inválida. Usá el formato AAAA-MM-DD con una fecha real, ej: 2026-12-31."
        )
    );

// Pide un número y devuelve lo que hay en la tabla para ese número (estado, dificultad, comparador...)
// <T> es el comodín de tipo (como en pipe): con Record<number, EstadoTarea> devuelve un EstadoTarea,
// con Record<number, Dificultad> devuelve una Dificultad. Una sola función sirve para las tres tablas
export const pedirOpcion = <T>(pregunta: string, opciones: Record<number, T>): T => {
    while (true) {
        // questionInt() ya repite sola la pregunta si el usuario escribe algo que no es un número entero
        const opcion = readlineSync.questionInt(pregunta);
        // "in" responde si esa clave existe en la tabla: evita que un 9 devuelva undefined sin avisar
        if (opcion in opciones) {
            return opciones[opcion]; // la opción existe: devuelvo lo que hay en la tabla
        }
        console.log("Opción inválida. Probá de nuevo."); // no existe: aviso y repito
    }
};