
import readlineSync from "readline-sync";
import { ejecutarMenuVencidas } from "./menus/menuVencidas.js";

import type { Tarea } from "./dominio/Tarea.js";

import { cargarTareas, guardarTareas } from "./persistencia/repositorioTareas.js";

import { filtrarActivas } from "./funcional/gestionTareas.js";

import { ejecutarMenuAgregar } from "./menus/menuAgregar.js";
import { ejecutarMenuVer } from "./menus/menuVer.js";
import { ejecutarMenuBuscar } from "./menus/menuBuscar.js";
import { ejecutarMenuEditar } from "./menus/menuEditar.js";
import { ejecutarMenuEliminar } from "./menus/menuEliminar.js";

// recibe la lista y devuelve una lista

type Accion = (tareas: readonly Tarea[]) => readonly Tarea[];

// TABLA DE ACCIONES:  reemplaza el switch

const ACCIONES: Record<number, Accion> = Object.freeze<Record<number, Accion>>({
    1: ejecutarMenuAgregar,   // ya devuelve una lista
    2: tareas => {
        ejecutarMenuVer(tareas); 
        return tareas;            
    },
    3: tareas => {
        ejecutarMenuBuscar(tareas);
        return tareas;
    },
    4: ejecutarMenuEditar,    
    5: ejecutarMenuEliminar,   
    6: tareas => {
        ejecutarMenuVencidas(tareas); 
        return tareas;                
    }
});

// async porque adentro uso await

const main = async (): Promise<void> => {
    //  la consigna pide evitar variables globales
 
    const ruta = "src/persistencia/tareas.json";

    // let porque esta variable se va a reasignar: es el único estado del programa
  
    let tareas: readonly Tarea[];
    try {
        
        tareas = await cargarTareas(ruta);
    } catch (error) {
       
        // En el catch "error" llega sin tipo: instanceof comprueba que sea un Error antes de leer .message
        console.log(`No se pudieron cargar las tareas: ${error instanceof Error ? error.message : String(error)}`);
        // Termino el programa
        return;
    }


   
    while (true) {
        console.log("\n=== GESTOR DE TAREAS ===");
        console.log(`Tareas activas: ${filtrarActivas(tareas).length}`); 
        console.log("1. Agregar\n2. Ver\n3. Buscar\n4. Editar\n5. Eliminar\n6.Ver listado de tareas vencidas\n0. Salir");

        
        const opcion = readlineSync.questionInt("Elegi una opcion: ");

        
        if (opcion === 0) {
            console.log("¡Hasta luego!");
            return; 
        }

        
        if (ACCIONES[opcion] === undefined) {
            console.log("Opcion invalida.");
        } else {
           //los paréntesis EJECUTAN el menú elegido
            const nueva = ACCIONES[opcion](tareas);

           // !== compara REFERENCIAS, no contenido: misma lista = el menú no cambió nada = no se guarda
            if (nueva !== tareas) {
                
                await guardarTareas(ruta, nueva);
                console.log("Cambios guardados.");
            }
            // si no cambió nada, es la misma
            tareas = nueva;
        }
    }
};

// Arranca el programa

await main();