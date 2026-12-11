# Gestor de Tareas

Trabajo Práctico Integrador de **Paradigmas de Programación**.

Aplicación de consola en **TypeScript** para gestionar una lista de tareas. Está resuelta combinando programación estructurada, orientada a objetos, funcional y una parte mínima de programación lógica, cada una aplicada donde mejor encaja.

**Integrantes:** Julián Rodríguez - Enzo Ceballos



---

## Requisitos

- Node.js 22 o superior
- npm

## Instalación y ejecución

```bash
npm install
npm run dev        # ejecuta src/index.ts directamente con tsx
```

Para compilar y ejecutar la versión compilada:

```bash
npm run build      # genera la carpeta dist/
npm start          # ejecuta dist/index.js
```

### Notas importantes

- **Ejecutar siempre desde la raíz del proyecto.** La ruta del archivo de datos (`src/persistencia/tareas.json`) es relativa a la carpeta desde donde se lanza el comando.
- **Windows / PowerShell:** si PowerShell bloquea los scripts, usar `npm.cmd` y `npx.cmd` en lugar de `npm` y `npx`.
- **Windows / caracteres especiales:** si en la consola se ven símbolos raros en lugar de tildes o estrellas (`★☆☆`), ejecutar `chcp 65001` en esa terminal antes de correr el programa.
- El archivo `tareas.json` debe contener como mínimo `[]`. Un archivo completamente vacío no es JSON válido.
- El programa no deja cargar un vencimiento anterior a hoy. Para probar el listado de vencidas hay que editar a mano la fecha de una tarea en `tareas.json`.

## Uso

Al abrir el programa se muestra cuántas tareas activas hay y el menú principal:

```
=== GESTOR DE TAREAS ===
Tareas activas: 0
1. Agregar
2. Ver
3. Buscar
4. Editar
5. Eliminar
6. Ver listado de tareas vencidas
0. Salir
```

Se elige una opción escribiendo su número. Las tareas se eligen por su **posición en la lista** que se muestra, nunca escribiendo el id.

---

## Funcionalidades

| Funcionalidad | Módulo principal | En el menú |
|---|---|---|
| Agregar tarea (con ID único UUID) | `funcional/gestionTareas.ts` | Sí |
| Ver tareas, con orden elegible | `funcional/ordenamiento.ts` | Sí |
| Buscar por título o por estado | `funcional/gestionTareas.ts` | Sí |
| Editar tarea | `funcional/gestionTareas.ts` | Sí |
| Eliminar tarea (eliminación lógica, con confirmación) | `funcional/gestionTareas.ts` | Sí |
| Persistencia en `tareas.json` | `persistencia/` | Automática |
| Listado de tareas vencidas | `logica/reglas.ts` | Sí (opción 6) |
| Estadísticas por estado y por dificultad | `funcional/estadisticas.ts` | _Pendiente de conectar_ |

> La función de estadísticas ya está escrita y probada por separado en su módulo. Falta únicamente agregar su opción al menú principal.

### Orden de las tareas

Se puede ordenar por **título**, **fecha de vencimiento**, **fecha de creación** o **dificultad**. Las tareas sin vencimiento quedan al final cuando se ordena por esa fecha.

### Dificultad con símbolos

La dificultad se muestra con estrellas: `★☆☆` (Fácil), `★★☆` (Media) y `★★★` (Difícil).

### Última edición

Cada tarea guarda la fecha de su última modificación. Al crearla coincide con la fecha de creación, y se actualiza en cada edición o eliminación.

### Tareas vencidas

Una tarea está vencida si tiene vencimiento y esa fecha es **anterior a hoy**. Si vence hoy, todavía no está vencida. Las eliminadas no aparecen. Como el estado "vencida" depende de la fecha de hoy, **no se guarda**: se calcula cada vez a partir del vencimiento.

---

## Estructura del proyecto

```
src/
├── index.ts                  Arranque, menú principal y guardado
├── dominio/                  Modelo (orientado a objetos)
│   ├── Tarea.ts                Entidad inmutable
│   ├── Tipos.ts                Tipos: estado, datos de tarea, cambios
│   └── dificultad/             Jerarquía de dificultades
│       ├── Dificultad.ts         Clase abstracta
│       ├── Facil.ts
│       ├── Media.ts
│       └── Dificil.ts
├── funcional/                Operaciones puras sobre la lista
│   ├── gestionTareas.ts        Agregar, eliminar, editar, filtrar, buscar
│   ├── ordenamiento.ts         Comparadores y ordenamiento
│   ├── estadisticas.ts         Total, cantidades y porcentajes
│   └── composicion.ts          pipe (composición de funciones)
├── validaciones/             Validación de entradas
│   └── validaciones.ts
├── logica/                   Reglas y consultas (parte lógica, mínima)
│   └── reglas.ts
├── persistencia/             Lectura y escritura en disco
│   ├── serializacion.ts        Tarea <-> JSON (puro)
│   ├── repositorioTareas.ts    Leer y escribir el archivo (impuro)
│   └── tareas.json             Datos guardados
└── menus/                    Presentación (consola)
    ├── formato.ts              Convierte tareas y estadísticas en texto
    ├── opciones.ts             Tablas número -> estado, dificultad, orden
    ├── prompts.ts              Pide datos al usuario y los valida
    ├── listado.ts              Lista numerada y elección de una tarea
    ├── menuAgregar.ts
    ├── menuVer.ts
    ├── menuBuscar.ts
    ├── menuEditar.ts
    ├── menuEliminar.ts
    └── menuVencidas.ts
```

Las dependencias van en una sola dirección: `menus -> funcional / logica / validaciones -> dominio`. El dominio no conoce a nadie, y solo `menus/` e `index.ts` usan la consola.

---

## Cómo se aplica cada paradigma

### Programación orientada a objetos

- **`Tarea`** es una entidad que encapsula su estado y su comportamiento (`actualizar`, `marcarEliminada`, `estaActiva`). Es **inmutable**: todos sus campos son `readonly`, el constructor termina con `Object.freeze(this)` y cada cambio devuelve una instancia nueva que conserva el mismo `id`.
- **`Dificultad`** es una clase abstracta con tres hijas (`Facil`, `Media`, `Dificil`). Cada una responde a los mismos mensajes (`nombre`, `peso`), y `comparar` y `estrellas()` se escriben una sola vez en la clase abstracta y se heredan.
- **Polimorfismo en lugar de condicionales:** ordenar por dificultad no usa `if` ni tablas de pesos. Se le pide a la dificultad que se compare con otra.
- **Una clase por archivo**, con una única responsabilidad cada una.

### Programación funcional

- Las operaciones sobre la lista (`agregarTarea`, `eliminarTarea`, `editarTarea`, `filtrarActivas`, `buscarPorTitulo`, `filtrarPorEstado`) reciben una lista y devuelven otra, sin modificar la original. Usan `map`, `filter` y spread, sin bucles.
- **Funciones de orden superior:** `ordenarTareas` recibe un comparador, `invertir` recibe un comparador y devuelve otro, y `pipe` recibe funciones.
- **Composición:** `pipe` (implementado con `reduce`) encadena `filtrarActivas` con el ordenamiento y con las búsquedas.
- **Estadísticas** con `map` y `filter`.
- **Inmutabilidad en dos capas:** `readonly` avisa al compilar y `Object.freeze` impide el cambio al ejecutar. Se aplica en el constructor de `Tarea` y en las constantes y tablas de búsqueda.
- **Pureza e inyección de lo impuro:** lo no determinista entra desde afuera. El UUID se genera únicamente en `agregarTarea`, y la fecha actual (`ahora`) se mira solo en los menús y viaja hacia abajo como parámetro. Por eso `Tarea` y casi todas las operaciones son puras. Lo impuro (UUID, reloj, disco, teclado y pantalla) está confinado en pocos puntos.

### Programación estructurada

- **Validación de entradas** (`validaciones/`): título, descripción, fecha `AAAA-MM-DD` y que el vencimiento no sea anterior a hoy. Nada entra al sistema sin pasar por una regla.
- **Separación entre presentación y lógica de negocio:** las funciones de formato devuelven texto y no imprimen. Los menús preguntan, delegan y muestran.
- **Modularización**, funciones de un único propósito y nombres descriptivos.
- **Sin variables globales:** la ruta del archivo y la lista de tareas se pasan por parámetro. La única variable que se reasigna es la lista de tareas dentro de `main`.
- **Sin duplicación:** una sola función base para pedir texto validado, y un solo módulo (`listado.ts`) para listar y elegir una tarea.

### Programación lógica (versión mínima)

Se incluyó una parte mínima, aplicada a **reportes y consultas**. Es una **simulación en TypeScript**: no usa un motor con unificación ni *backtracking*.

- **Hechos:** los datos de cada tarea (estado, vencimiento, dificultad, si está eliminada).
- **Reglas (predicados):** cada una responde sí o no sobre una tarea y tiene una sola idea: `estaSinTerminar`, `esDificil`, `estaVencida`.
- **Regla compuesta:** `estaAbierta` = activa y sin terminar.
- **Consulta:** `tareasVencidas` aplica `estaVencida` sobre la lista con `filter` (opción 6 del menú).
- **Universo cerrado:** si no hay nada que pruebe una condición, es falsa. Una tarea sin vencimiento no está vencida.

---

## Decisiones de diseño

- **Eliminación lógica (soft delete):** una tarea eliminada queda en el archivo con `"eliminada": true` y los menús la ocultan. Se conserva el historial. Por eso `eliminarTarea` y `editarTarea` reciben la lista completa y no solo las activas.
- **ID único:** UUID generado con `randomUUID` en `agregarTarea`. El modelo recibe el id ya resuelto, y el id se conserva en todas las versiones de una tarea.
- **Guardado solo si hubo cambios:** cada menú devuelve la misma lista si no cambió nada, y `index.ts` guarda solo cuando la referencia es distinta.
- **Archivo inexistente vs. archivo dañado:** si `tareas.json` no existe, se empieza con una lista vacía. Si existe pero está dañado, el programa avisa y **termina sin tocar el archivo**, para no sobrescribir los datos con una lista vacía.
- **Tablas en lugar de `switch`:** las opciones numéricas de los menús (estado, dificultad, orden, búsqueda y menú principal) se resuelven con tablas de búsqueda. En algunas el valor es una función.

### Formato del archivo de datos

```json
[
  {
    "id": "3b241101-e2bb-4255-8caf-4136c566a962",
    "titulo": "Comprar pan",
    "descripcion": null,
    "estado": "Pendiente",
    "vencimiento": "2026-12-31",
    "dificultad": "Difícil",
    "creacion": "2026-11-29T00:00:00.000Z",
    "ultimaEdicion": "2026-11-29T00:00:00.000Z",
    "eliminada": false
  }
]
```

La dificultad se guarda por su nombre y las fechas como texto ISO. Al leer el archivo, `serializacion.ts` reconstruye los objetos `Dificultad` y los `Date`.

---

## Limitaciones conocidas

- No hay una opción para **restaurar** una tarea eliminada. Los datos se conservan en el archivo, pero ningún menú las recupera.
- Al editar, dejar un campo vacío significa "no cambiar", por lo que **no se puede borrar** una descripción o un vencimiento, solo reemplazarlos.
- Las **estadísticas** están implementadas pero todavía no tienen opción en el menú.
- El listado de **vencidas** incluye también las tareas Terminadas o Canceladas con fecha pasada, porque consulta "no eliminada" y no "abierta".
- `estaSinTerminar`, `esDificil` y `estaAbierta` están escritas, pero ninguna consulta las usa todavía.
- Si falla el guardado en disco (por ejemplo, por falta de permisos), el programa termina con el error.
- Si el archivo trae una dificultad inexistente, la tarea se carga como Fácil sin avisar.
- `readonly` no protege el interior de un `Date`, y `Object.freeze` es superficial: el `Date` sigue siendo mutable si alguien llama a métodos como `setFullYear` sobre `tarea.creacion`.

---

## Tecnologías

- TypeScript
- Node.js (módulos ES)
- `readline-sync` para leer datos por consola
- `tsx` para ejecutar TypeScript en desarrollo