// Cantidad TOTAL de estrellas que se muestran (llenas + vacías)
// Constante con nombre, así el 3 no queda suelto como "número mágico" dentro del método
const MAX_ESTRELLAS = 3;

// "abstract class" = un molde que NO se puede usar con "new" directamente
// Solo sirve para que las clases hijas (Facil, Media, Dificil) hereden de él
export abstract class Dificultad {

    // "abstract" = el molde NO da el valor, OBLIGA a cada hija a darlo
    abstract readonly nombre: string;   // el texto que se muestra y se guarda: "Fácil", "Media" o "Difícil"
    abstract readonly peso: number;     // número para poder comparar: 1 = más fácil, 3 = más difícil

    // Método COMPARTIDO: se escribe una sola vez acá y las tres hijas lo heredan
    comparar(otra: Dificultad): number {
        // negativo si esta pesa menos, positivo si pesa más, 0 si empatan (lo que necesita sort)
        return this.peso - otra.peso;
    }

    // NUEVO: devuelve la dificultad como estrellas, ej: "★★☆"
    // También es compartido: las tres hijas lo heredan sin escribir nada
    estrellas(): string {
        // "★".repeat(2) da "★★": repite el carácter tantas veces como pesa esta dificultad
        const llenas = "★".repeat(this.peso);
        // las vacías son las que faltan para llegar al total: 3 - 2 = 1, entonces "☆".repeat(1) da "☆"
        const vacias = "☆".repeat(MAX_ESTRELLAS - this.peso);
        // pego las dos partes con "+": "★★" + "☆" da "★★☆"
        return llenas + vacias;
    }
}