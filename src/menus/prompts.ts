import readlineSync from "readline-sync"; // síncrona: el programa espera hasta el Enter
// Las reglas viven en validaciones/ (negocio): acá solo decido si repregunto
import { tituloValido, descripcionValida, esFechaValida, esFechaNoPasada } from "../validaciones/validaciones.js";

// "" -> null: las tareas guardan null cuando falta un dato opcional
const aNullSiVacio = (texto: string): string | null =>
    texto === "" ? null : texto;

// Base: repregunta hasta que el texto cumpla la regla. Las demás la reutilizan
const pedirTextoValido = (
    pregunta: string,
    esValido: (texto: string) => boolean, // la regla llega como función (orden superior)
    mensajeError: string
): string => {
    // while(true) + return: el return corta cuando es válido. Imperativo a propósito: leer el teclado es impuro
    while (true) {
        const texto = readlineSync.question(pregunta).trim(); // trim una sola vez, acá: todas las reglas reciben texto limpio
        if (esValido(texto)) {
            return texto;
        }
        console.log(mensajeError);
    }
};

// Igual que la base, pero Enter es válido y devuelve null (campo opcional, o "no cambiar" al editar)
export const pedirTextoOpcional = (
    pregunta: string,
    esValido: (texto: string) => boolean, // se aplica solo si escribió algo
    mensajeError: string
): string | null =>
    aNullSiVacio(
        pedirTextoValido(
            pregunta,
            texto => texto === "" || esValido(texto), // Enter siempre pasa; lo demás se valida
            mensajeError
        )
    );

export const pedirTitulo = (): string =>
    pedirTextoValido(
        "Título: ",
        tituloValido, // sin paréntesis: se pasa la regla, no su resultado
        "El título no puede estar vacío ni ser demasiado largo." // sin números: si el límite cambia, el mensaje sigue siendo cierto
    );

export const pedirDescripcion = (): string | null =>
    pedirTextoOpcional(
        "Descripción (Enter para dejarla vacía): ",
        descripcionValida,
        "La descripción es demasiado larga."
    );

// Hoy en AAAA-MM-DD con la hora de tu compu (UTC cambia de día a las 21 en Argentina)
// "sv-SE" (sueco) escribe la fecha justo en ese formato. Lee el reloj: es impura
const hoyLocal = (): string => new Date().toLocaleDateString("sv-SE");

// Fecha real Y no anterior a hoy. El reloj se lee acá y se pasa a la regla pura por parámetro
export const esVencimientoValido = (texto: string): boolean =>
    esFechaValida(texto) && esFechaNoPasada(texto, hoyLocal());

export const pedirVencimiento = (): string | null =>
    pedirTextoOpcional(
        "Vencimiento AAAA-MM-DD (Enter si no tiene): ",
        esVencimientoValido,
        "Fecha inválida o ya pasada. Usá AAAA-MM-DD desde hoy en adelante, ej: 2026-12-31."
    );

// Pide un número y devuelve lo que hay en la tabla para ese número
// <T> es el comodín de tipo: una sola función sirve para todas las tablas
export const pedirOpcion = <T>(pregunta: string, opciones: Record<number, T>): T => {
    while (true) {
        const opcion = readlineSync.questionInt(pregunta); // repregunta sola si no es un entero
        // Si la clave no existe da undefined: comprobarlo evita que un 9 devuelva undefined sin avisar
        if (opciones[opcion] !== undefined) {
            return opciones[opcion];
        }
        console.log("Opción inválida. Probá de nuevo.");
    }
};

// Igual, pero el 0 significa "no cambiar" y devuelve null (T | null = el valor de la tabla, o nada)
export const pedirOpcionOpcional = <T>(pregunta: string, opciones: Record<number, T>): T | null => {
    while (true) {
        const opcion = readlineSync.questionInt(pregunta);
        if (opcion === 0) {
            return null; // no es un error, es una respuesta normal
        }
        if (opciones[opcion] !== undefined) {
            return opciones[opcion];
        }
        console.log("Opción inválida. Probá de nuevo.");
    }
};