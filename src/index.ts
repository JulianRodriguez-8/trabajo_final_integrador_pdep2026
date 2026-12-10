// readlineSync: lee lo que el usuario escribe en la terminal (el programa espera hasta el Enter)
import readlineSync from "readline-sync";
import { ejecutarMenuVencidas } from "./menus/menuVencidas.js";
// Tarea solo como TIPO: acá no uso "new Tarea", solo la nombro en las firmas
import type { Tarea } from "./dominio/Tarea.js";
// Las dos únicas funciones que tocan el disco (async: devuelven promesas)
import { cargarTareas, guardarTareas } from "./persistencia/repositorioTareas.js";
// Para mostrar cuántas tareas activas hay en el menú principal
import { filtrarActivas } from "./funcional/gestionTareas.js";
// Los cinco menús que ya escribiste
import { ejecutarMenuAgregar } from "./menus/menuAgregar.js";
import { ejecutarMenuVer } from "./menus/menuVer.js";
import { ejecutarMenuBuscar } from "./menus/menuBuscar.js";
import { ejecutarMenuEditar } from "./menus/menuEditar.js";
import { ejecutarMenuEliminar } from "./menus/menuEliminar.js";

// Una "Accion" es una función que recibe la lista y devuelve una lista
// Si el menú no cambió nada, devuelve LA MISMA lista (así sabemos que no hay que guardar)
type Accion = (tareas: readonly Tarea[]) => readonly Tarea[];

// TABLA DE ACCIONES: número elegido -> qué menú ejecutar (reemplaza el switch de tu TP4)
// Los valores son FUNCIONES, sin paréntesis: todavía no se ejecutan
const ACCIONES: Record<number, Accion> = Object.freeze<Record<number, Accion>>({
    1: ejecutarMenuAgregar,   // ya devuelve una lista, entra directo en la tabla
    // ver y buscar devuelven void (no cambian nada), así que no encajan en el tipo Accion
    // Por eso van envueltas en una flecha: ejecuta el menú y después devuelve la misma lista
    2: tareas => {
        ejecutarMenuVer(tareas);  // muestra y deja ver el detalle
        return tareas;            // la lista no cambió: devuelvo la misma
    },
    3: tareas => {
        ejecutarMenuBuscar(tareas);
        return tareas;
    },
    4: ejecutarMenuEditar,    // devuelve una lista (la misma o una nueva)
    5: ejecutarMenuEliminar,   // ídem
    6: tareas => {
        ejecutarMenuVencidas(tareas); // muestra las tareas vencidas
        return tareas;                // la lista no cambió: devuelvo la misma
    }
});

// main es async porque adentro uso await (leer y escribir el archivo son operaciones con promesas)
// Promise<void> = "te prometo avisarte cuando termine, pero no te devuelvo ningún dato"
const main = async (): Promise<void> => {
    // La ruta es una constante LOCAL (no global): la consigna pide evitar variables globales
    // Se lee desde la carpeta donde ejecutás el comando, por eso hay que correrlo desde la raíz del proyecto
    const ruta = "src/persistencia/tareas.json";

    // let porque esta variable se va a reasignar: es el único estado del programa
    // Se declara sin valor y se asigna dentro del try
    let tareas: readonly Tarea[];
    try {
        // await espera a que se lea el archivo. Sin await, "tareas" sería una promesa y no la lista
        tareas = await cargarTareas(ruta);
    } catch (error) {
        // Si el archivo existe pero está dañado, cargarTareas lanza el error y caemos acá
        // En el catch "error" llega sin tipo: instanceof comprueba que sea un Error antes de leer .message
        // El console.log SÍ va acá: index.ts es capa de presentación
        console.log(`No se pudieron cargar las tareas: ${error instanceof Error ? error.message : String(error)}`);
        // Termino el programa. Si siguiera con una lista vacía, la próxima vez que guardara
        // sobrescribiría el archivo dañado y se perderían todas las tareas
        return;
    }
    // Acá TypeScript sabe que "tareas" ya tiene valor: el único camino sin asignar terminó en return

    // while (true): el programa se repite hasta que el usuario elija salir
    // El return de adentro corta la función, así que no hace falta break ni una bandera
    while (true) {
        console.log("\n=== GESTOR DE TAREAS ===");
        console.log(`Tareas activas: ${filtrarActivas(tareas).length}`); // cuenta solo las no eliminadas
        console.log("1. Agregar\n2. Ver\n3. Buscar\n4. Editar\n5. Eliminar\n6.Ver listado de tareas vencidas\n0. Salir");

        // questionInt repite sola la pregunta si el usuario escribe algo que no es un número entero
        const opcion = readlineSync.questionInt("Elegi una opcion: ");

        // El 0 no está en la tabla de acciones, por eso se chequea aparte y ANTES
        if (opcion === 0) {
            console.log("¡Hasta luego!");
            return; // termina main, y con eso termina el programa
        }

        // Si la opción no está en la tabla, la búsqueda da undefined (igual que en menuBuscar)
        if (ACCIONES[opcion] === undefined) {
            console.log("Opcion invalida.");
        } else {
            // ACCIONES[opcion] es la función; los paréntesis con (tareas) la EJECUTAN y dan la lista resultante
            const nueva = ACCIONES[opcion](tareas);

            // !== compara REFERENCIAS (si es el mismo objeto en memoria), no el contenido
            // Si el menú no cambió nada, devolvió la misma lista: es la misma referencia y no se guarda
            if (nueva !== tareas) {
                // await espera a que termine de escribir antes de seguir
                await guardarTareas(ruta, nueva);
                console.log("Cambios guardados.");
            }
            // Reemplazo la lista vieja por la nueva (si no cambió nada, es la misma)
            tareas = nueva;
        }
    }
};

// Arranca el programa
// await suelto, afuera de cualquier función, funciona porque tu package.json tiene "type": "module"
// y tu tsconfig usa NodeNext con target ES2022
await main();