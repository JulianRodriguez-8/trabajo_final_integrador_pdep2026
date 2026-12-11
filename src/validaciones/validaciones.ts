
const MAX_TITULO = 100;        
const MAX_DESCRIPCION = 500;   


export const tituloValido = (titulo: string): boolean => {
    const sinEspacios = titulo.trim();               
    return sinEspacios !== "" && sinEspacios.length <= MAX_TITULO; 
};

export const descripcionValida = (descripcion: string): boolean =>
    descripcion.length <= MAX_DESCRIPCION;           


export const esFechaValida = (texto: string): boolean => {

    // PASO 1: ¿el texto tiene la forma correcta?
    // Lo que está entre las barras / ... / es una expresión regular: un "molde" para textos
    //   ^      -> el texto EMPIEZA acá (sin esto, "hola 2026-12-31" pasaría)
    //   \d     -> un dígito (0 a 9)
    //   {4}    -> lo anterior, 4 veces (entonces \d{4} = 4 dígitos, el año)
    //   -      -> un guion, tal cual
    //   \d{2}  -> 2 dígitos (el mes), después otro guion, y 2 dígitos más (el día)
    //   $      -> el texto TERMINA acá (sin esto, "2026-12-31 chau" pasaría)
    // .test(texto) -> pregunta "¿este texto encaja en el molde?" y responde true o false
    const tieneFormato = /^\d{4}-\d{2}-\d{2}$/.test(texto);
    if (!tieneFormato) {
        return false;    
    }

    // PASO 2: ¿JavaScript logra entenderlo como fecha?
    const fecha = new Date(texto);                   // intento convertir el texto en fecha; si el mes es 13, NO da error: crea una "fecha inválida"
    // getTime() devuelve la fecha como número (milisegundos). En una fecha inválida devuelve NaN
    // NaN significa "Not a Number" (no es un número)
    // Number.isNaN(x) -> devuelve true si x es NaN. No se usa "=== NaN" porque en JavaScript NaN === NaN da false (rareza del lenguaje)
    if (Number.isNaN(fecha.getTime())) {
        return false;                               
    }

    
   
    // .slice(0, 10) corta el texto desde la posición 0 hasta la 10
   
    return fecha.toISOString().slice(0, 10) === texto;
};



// "hoy" llega por parámetro (igual que en estaVencida), así la función sigue siendo pura
export const esFechaNoPasada = (texto: string, hoy: string): boolean =>
    texto >= hoy; 