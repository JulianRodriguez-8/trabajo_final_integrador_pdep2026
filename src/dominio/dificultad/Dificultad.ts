
const MAX_ESTRELLAS = 3;


export abstract class Dificultad {

  
    abstract readonly nombre: string;  
    abstract readonly peso: number;     // número para comparar: 1, 2 o 3

    // Método COMPARTIDO: se escribe una so
    comparar(otra: Dificultad): number {
        // negativo si esta pesa menos, positivo si pesa más, 0 si empatan 
        return this.peso - otra.peso;
    }

    estrellas(): string {
        //repite el carácter tantas veces como pesa esta dificultad
        const llenas = "★".repeat(this.peso);
        
        const vacias = "☆".repeat(MAX_ESTRELLAS - this.peso);
        
        return llenas + vacias;
    }
}