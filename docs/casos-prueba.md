# Especificación de casos de prueba

## 1. Identificación del documento

- Proyecto: Auditoría de calidad y validación de un gestor de tareas.
- Identificador: ECP-001.
- Versión: 1.0.
- Responsable: Zaida Mejía.
- Fecha: 5 de diciembre de 2026.
- Plan de pruebas asociado: PP-001.
- Referencia normativa: ISO/IEC/IEEE 29119.
- Modelo de calidad: ISO/IEC 25010.
- Estado: Diseñado, pendiente de ejecución.

## 2. Objetivo

Diseñar casos de prueba que permitan verificar el cumplimiento de los requisitos funcionales y no funcionales del sistema de gestión de tareas, considerando escenarios positivos, negativos, valores límite, persistencia, recuperación, rendimiento y mantenibilidad.

Cada caso establece previamente las condiciones de ejecución, los datos de entrada y el resultado esperado, permitiendo comparar posteriormente el comportamiento real del producto con los criterios de aceptación definidos.

## 3. Precondiciones generales

- Disponer del código fuente implementado.
- Contar con Node.js y las dependencias instaladas.
- Tener Vitest correctamente configurado.
- Utilizar datos ficticios.
- Crear directorios temporales independientes para las pruebas de persistencia.
- Evitar modificaciones sobre el archivo original data/tareas.json.
- Disponer de los requisitos, la matriz de calidad y el plan de pruebas.

## 4. Clasificación de los casos

Los casos se clasifican según su finalidad:

- Positivos: comprueban el comportamiento con entradas válidas.
- Negativos: comprueban el rechazo de entradas incorrectas.
- Frontera: evalúan los límites establecidos en los requisitos.
- Recuperación: comprueban el comportamiento ante problemas de almacenamiento.
- Persistencia: verifican la conservación de información.
- Rendimiento: evalúan el comportamiento temporal.
- Verificación técnica: comprueban la arquitectura, cobertura y reproducibilidad.

## 5. Casos de prueba funcionales positivos

| ID | Requisito | Escenario | Datos de entrada o acción | Resultado esperado |
| CP-01 | RF-01 | Crear una tarea válida | Título: Estudiar; descripción: Revisar apuntes | Se crea una tarea con UUID, título, descripción y estado pendiente. |
| CP-02 | RF-01 | Crear una tarea sin descripción | Título: Leer | Se crea correctamente con descripción vacía. |
| CP-03 | RF-01 | Generar identificadores únicos | Crear dos tareas con el mismo título | Los identificadores generados son diferentes. |
| CP-04 | RF-02 | Consultar todas las tareas | Crear dos tareas y solicitar el listado | Se recuperan las dos tareas registradas. |
| CP-05 | RF-02 | Consultar una tarea individual | Identificador de una tarea existente | Se recupera la tarea correspondiente. |
| CP-06 | RF-03 | Actualizar el estado | Cambiar de pendiente a en_progreso y luego a completada | Los cambios se realizan correctamente. |
| CP-07 | RF-04 | Eliminar una tarea | Identificador de una tarea existente | Se devuelve la tarea eliminada y deja de aparecer en el almacenamiento. |
| CP-08 | RF-01, RF-05 | Normalizar espacios | Título y descripción con espacios al inicio y al final | Se almacenan los textos sin espacios innecesarios. |

## 6. Casos negativos y de valores límite

| ID | Requisito | Escenario | Datos de entrada | Resultado esperado |
| CP-09 | RF-05, RF-07 | Título vacío | Cadena vacía | Se genera RangeError y no se registra la tarea. |
| CP-10 | RF-05, RF-07 | Título con espacios | Cadena formada únicamente por espacios | Se genera RangeError. |
| CP-11 | RF-05, RF-07 | Tipo de título incorrecto | Número 123 | Se genera TypeError. |
| CP-12 | RF-01, RF-05 | Longitud mínima del título | Un carácter | La tarea se registra correctamente. |
| CP-13 | RF-01, RF-05 | Longitud máxima del título | 100 caracteres | La tarea se registra correctamente. |
| CP-14 | RF-05, RF-07 | Título superior al límite | 101 caracteres | Se genera RangeError. |
| CP-15 | RF-01, RF-05 | Descripción en el límite máximo | 500 caracteres | La descripción se acepta correctamente. |
| CP-16 | RF-05, RF-07 | Descripción superior al límite | 501 caracteres | Se genera RangeError. |
| CP-17 | RF-05, RF-07 | Tipo de descripción incorrecto | Número 123 | Se genera TypeError. |
| CP-18 | RF-05, RF-07 | Estado no permitido | cancelada | Se genera RangeError y se conserva el estado anterior. |
| CP-19 | RF-05, RF-07 | Tipo de estado incorrecto | Número 1 | Se genera TypeError. |
| CP-20 | RF-05, RF-07 | Identificador vacío | Cadena vacía | Se genera TypeError. |
| CP-21 | RF-05, RF-07 | Tipo de identificador incorrecto | Número 123 | Se genera TypeError. |
| CP-22 | RF-02, RF-05, RF-07 | Consultar tarea inexistente | ID inexistente | Se genera una excepción con el mensaje Tarea no encontrada. |
| CP-23 | RF-03, RF-05, RF-07 | Actualizar tarea inexistente | ID inexistente y estado válido | Se genera una excepción y no se modifican los datos. |
| CP-24 | RF-04, RF-05, RF-07 | Eliminar tarea inexistente | ID inexistente | Se genera una excepción y se conserva la información almacenada. |

## 7. Casos de persistencia y recuperación

| ID | Requisito | Escenario | Procedimiento | Resultado esperado |
| CP-25 | RF-06, RNF-02 | Persistencia de tareas | Crear una tarea y generar una nueva instancia del gestor utilizando el mismo archivo | La tarea se recupera correctamente desde el almacenamiento. |
| CP-26 | RF-08, RNF-02 | Archivo inexistente | Inicializar el repositorio con una ruta nueva | Se crea un archivo JSON con un arreglo vacío. |
| CP-27 | RF-07, RF-08 | Archivo JSON dañado | Introducir contenido JSON inválido e intentar consultar y crear tareas | Se informa el error y se conserva el contenido original. |
| CP-28 | RF-07, RF-08 | Estructura JSON incompatible | Almacenar un objeto en lugar de un arreglo | Se genera una excepción de lectura. |
| CP-29 | RF-07, RNF-02 | Guardar una estructura inválida | Enviar un objeto al método guardarTodas | Se genera TypeError y no se modifica el almacenamiento. |
| CP-30 | RF-05, RNF-02 | Integridad ante entradas inválidas | Crear una tarea válida e intentar registrar otra con datos incorrectos | La información válida permanece sin modificaciones. |
| CP-31 | RF-07, RF-08 | Error de inicialización | Intentar crear almacenamiento dentro de una ruta cuyo directorio padre es un archivo | Se genera una excepción de inicialización controlada. |
| CP-32 | RF-07, RNF-02 | Error de escritura | Simular un fallo durante el reemplazo del archivo definitivo | Se informa el error, se conserva el almacenamiento anterior y se elimina el archivo temporal. |

## 8. Casos no funcionales y de verificación técnica

| ID | Requisito | Escenario | Método de evaluación | Resultado esperado |
| CP-33 | RNF-03 | Rendimiento de consulta | Consultar un conjunto de 100 tareas almacenadas durante 30 repeticiones | Tiempo promedio inferior a 100 ms. |
| CP-34 | RNF-04 | Modularidad del código | Revisar la estructura y las responsabilidades de los componentes | Existencia de tres módulos diferenciados para lógica, validación y persistencia. |
| CP-35 | RNF-05 | Cobertura de código | Ejecutar Vitest con el proveedor V8 | Cobertura mínima del 90 % en líneas, sentencias, funciones y ramas. |
| CP-36 | RNF-06 | Reproducibilidad | Ejecutar npm ci y posteriormente npm test | Instalación y ejecución correctas, sin errores que impidan las pruebas. |

## 9. Procedimientos detallados de casos representativos

### CP-01: Creación de una tarea válida

Prioridad: Alta.

Precondición: Repositorio temporal inicializado con un arreglo vacío.

Procedimiento:

1. Crear una instancia del gestor de tareas.
2. Invocar el método crearTarea con el título Estudiar y la descripción Revisar apuntes.
3. Comprobar el identificador generado.
4. Verificar el título, la descripción y el estado.
5. Consultar el almacenamiento.

Resultado esperado: La tarea contiene un identificador UUID, conserva los datos ingresados y presenta el estado pendiente. El registro existe en el almacenamiento JSON.

Método: Automatizado con Vitest.

### CP-14: Título superior al límite permitido

Prioridad: Alta.

Precondición: Gestor de tareas inicializado.

Procedimiento:

1. Generar un título de 101 caracteres.
2. Invocar el método crearTarea.
3. Comprobar la excepción generada.
4. Verificar que el almacenamiento no fue modificado.

Resultado esperado: Se genera RangeError con un mensaje relacionado con el límite de 100 caracteres y no se registra ninguna tarea inválida.

Método: Automatizado con Vitest.

### CP-25: Persistencia de información

Prioridad: Alta.

Precondición: Archivo JSON temporal disponible.

Procedimiento:

1. Crear una instancia del gestor de tareas.
2. Registrar una tarea válida.
3. Crear una segunda instancia del gestor con la misma ruta de almacenamiento.
4. Consultar la tarea utilizando su identificador.
5. Comparar los datos recuperados con los originales.

Resultado esperado: La segunda instancia recupera correctamente la información previamente almacenada.

Método: Automatizado con Vitest.

### CP-27: Recuperación ante JSON dañado

Prioridad: Alta.

Precondición: Archivo temporal creado con contenido JSON inválido.

Procedimiento:

1. Preparar un archivo con contenido JSON incorrecto.
2. Inicializar el repositorio utilizando dicho archivo.
3. Intentar consultar las tareas.
4. Intentar crear una nueva tarea.
5. Comprobar las excepciones generadas.
6. Comparar el contenido del archivo con su contenido original.

Resultado esperado: Las operaciones informan el error de lectura y el contenido original permanece sin modificaciones.

Método: Automatizado con Vitest.

### CP-33: Rendimiento de consulta

Prioridad: Media.

Precondición: Almacenamiento temporal con exactamente 100 tareas válidas.

Procedimiento:

1. Preparar las 100 tareas.
2. Inicializar el gestor.
3. Ejecutar 30 consultas del listado completo.
4. Medir individualmente los tiempos mediante performance.now().
5. Calcular el tiempo mínimo, máximo y promedio.
6. Comparar el promedio con el criterio de aceptación.

Resultado esperado: El tiempo promedio de consulta es inferior a 100 milisegundos.

Método: Script automatizado de rendimiento independiente.

## 10. Matriz de trazabilidad

| Requisito | Casos asociados |
| RF-01 | CP-01, CP-02, CP-03, CP-08, CP-12, CP-13, CP-15 |
| RF-02 | CP-04, CP-05, CP-22 |
| RF-03 | CP-06, CP-23 |
| RF-04 | CP-07, CP-24 |
| RF-05 | CP-08 al CP-24, CP-30 |
| RF-06 | CP-25 |
| RF-07 | CP-09 al CP-11, CP-14, CP-16 al CP-24, CP-27 al CP-29, CP-31, CP-32 |
| RF-08 | CP-26, CP-27, CP-28, CP-31 |
| RNF-01 | CP-01 al CP-32 |
| RNF-02 | CP-25 al CP-32 |
| RNF-03 | CP-33 |
| RNF-04 | CP-34 |
| RNF-05 | CP-35 |
| RNF-06 | CP-36 |

## 11. Relación con los atributos de calidad

| Atributo ISO/IEC 25010 | Casos asociados |
| Adecuación funcional | CP-01 al CP-24 |
| Fiabilidad | CP-25 al CP-32 y CP-36 |
| Eficiencia de desempeño | CP-33 |
| Mantenibilidad | CP-34, CP-35 y CP-36 |

## 12. Registro de ejecución

Los resultados reales se incorporarán después de ejecutar las pruebas. No se asignará el estado aprobado a ningún caso sin contar con evidencia verificable.

| Grupo | Cantidad | Ejecutados | Aprobados | Fallidos | Pendientes |
| Funcionales positivos | 8 | 0 | 0 | 0 | 8 |
| Negativos y frontera | 16 | 0 | 0 | 0 | 16 |
| Persistencia y recuperación | 8 | 0 | 0 | 0 | 8 |
| Rendimiento y verificación técnica | 4 | 0 | 0 | 0 | 4 |
| Total | 36 | 0 | 0 | 0 | 36 |

La instalación mediante npm ci ya cuenta con evidencia satisfactoria; sin embargo, CP-36 permanecerá pendiente hasta comprobar también la ejecución de npm test.

## 13. Criterios de evaluación

- Ejecutar el 100 % de los casos planificados.
- Obtener un porcentaje general de aprobación igual o superior al 90 %.
- Aprobar todos los casos funcionales obligatorios CP-01 al CP-32.
- No mantener defectos críticos o altos abiertos.
- Alcanzar una cobertura mínima del 90 % en cada indicador.
- Cumplir el criterio de rendimiento establecido.
- Verificar la persistencia, recuperación e integridad de los datos.
- Conservar evidencias trazables de los resultados.

Los umbrales corresponden a los criterios académicos definidos para el proyecto y no representan porcentajes obligatorios impuestos por las normas internacionales.

## 14. Reflexión crítica

El diseño de casos de prueba permite transformar los requisitos del software en escenarios concretos y verificables. La aplicación de particiones de equivalencia y análisis de valores límite contribuye a identificar errores que podrían pasar inadvertidos si únicamente se evaluaran situaciones habituales de funcionamiento.

La incorporación de escenarios de persistencia, recuperación y manejo de excepciones resulta especialmente importante debido a que el sistema utiliza archivos JSON como mecanismo de almacenamiento. Una operación funcionalmente correcta no sería suficiente si provocara pérdida de información o alteraciones inesperadas de los datos.

Asimismo, la evaluación de rendimiento, cobertura y modularidad complementa las pruebas funcionales y permite analizar diferentes características de calidad.

Sin embargo, la cantidad de casos diseñados no garantiza por sí sola la ausencia de defectos. La calidad de la evaluación depende de la pertinencia de los escenarios, la precisión de las aserciones, la independencia de las pruebas y la conservación de evidencias reales.

La trazabilidad entre requisitos, casos de prueba y atributos de calidad permitirá sustentar objetivamente el dictamen final de validación.

## Registro de ejecución y resultados obtenidos

- Fecha de ejecución: 5 de diciembre de 2026.
- Responsable: Zaida Mejía.
- Herramienta: Vitest 5.1.1.
- Entorno: Windows, Node.js 22.21.0, npm 10.9.4 y Vite 7.3.8.
- Evidencia: evidencias/pruebas-reejecucion.txt.
- Incidencia asociada: INC-001, cerrada.

### Resultados individuales

| ID | Resultado real observado | Estado | Tiempo |
| CP-01 | Tarea creada con identificador válido y estado pendiente. | Aprobado | 8 ms |
| CP-02 | Tarea creada con descripción vacía. | Aprobado | 3 ms |
| CP-03 | Identificadores diferentes para tareas con el mismo título. | Aprobado | 6 ms |
| CP-04 | Listado de tareas obtenido correctamente. | Aprobado | 5 ms |
| CP-05 | Tarea consultada mediante su identificador. | Aprobado | 5 ms |
| CP-06 | Estados actualizados correctamente. | Aprobado | 7 ms |
| CP-07 | Tarea eliminada y retirada del almacenamiento. | Aprobado | 9 ms |
| CP-08 | Espacios innecesarios eliminados. | Aprobado | 4 ms |
| CP-09 | Título vacío rechazado. | Aprobado | 6 ms |
| CP-10 | Título compuesto por espacios rechazado. | Aprobado | 2 ms |
| CP-11 | Título numérico rechazado. | Aprobado | 3 ms |
| CP-12 | Título de un carácter aceptado. | Aprobado | 5 ms |
| CP-13 | Título de 100 caracteres aceptado. | Aprobado | 4 ms |
| CP-14 | Título de 101 caracteres rechazado sin modificar el almacenamiento. | Aprobado | 3 ms |
| CP-15 | Descripción de 500 caracteres aceptada. | Aprobado | 4 ms |
| CP-16 | Descripción de 501 caracteres rechazada. | Aprobado | 3 ms |
| CP-17 | Descripción numérica rechazada. | Aprobado | 3 ms |
| CP-18 | Estado no permitido rechazado. | Aprobado | 4 ms |
| CP-19 | Estado de tipo incorrecto rechazado. | Aprobado | 4 ms |
| CP-20 | Identificador vacío rechazado. | Aprobado | 2 ms |
| CP-21 | Identificador numérico rechazado. | Aprobado | 2 ms |
| CP-22 | Consulta de tarea inexistente controlada. | Aprobado | 2 ms |
| CP-23 | Actualización de tarea inexistente rechazada. | Aprobado | 4 ms |
| CP-24 | Eliminación de tarea inexistente rechazada. | Aprobado | 4 ms |
| CP-25 | Información recuperada desde una nueva instancia. | Aprobado | 5 ms |
| CP-26 | Archivo inexistente inicializado correctamente. | Aprobado | 7 ms |
| CP-27 | JSON dañado detectado sin sobrescribir su contenido. | Aprobado | 5 ms |
| CP-28 | Estructura JSON incompatible rechazada. | Aprobado | 4 ms |
| CP-29 | Guardado de estructura inválida rechazado. | Aprobado | 6 ms |
| CP-30 | Datos originales conservados ante entradas inválidas. | Aprobado | 5 ms |
| CP-31 | Error de inicialización controlado. | Aprobado | 4 ms |
| CP-32 | Error de escritura simulado controlado y datos conservados. | Aprobado | 8 ms |
| CP-33 | Evaluación de rendimiento pendiente. | Pendiente | N/A |
| CP-34 | Revisión formal de arquitectura pendiente de consolidación. | Pendiente | N/A |
| CP-35 | Medición de cobertura pendiente. | Pendiente | N/A |
| CP-36 | Instalación limpia y ejecución de pruebas satisfactorias. | Aprobado | N/A |

### Resumen de ejecución automatizada

- Archivos de prueba ejecutados: 3.
- Casos automatizados planificados: 32.
- Casos automatizados ejecutados: 32.
- Casos automatizados aprobados: 32.
- Casos automatizados fallidos: 0.
- Casos automatizados bloqueados: 0.
- Porcentaje de aprobación: 100 %.
- Tasa de ejecución automatizada: 100 %.
- Duración total reportada por Vitest: 387 ms.
- Código de salida: 0.

### Avance global de la evaluación

Considerando los 36 casos definidos en la planificación original, se dispone de evidencia satisfactoria para 33 casos, incluyendo la comprobación técnica CP-36.

Los casos CP-33, CP-34 y CP-35 permanecen pendientes de consolidación o ejecución formal.

La tasa de ejecución global preliminar es de 91,67 %.

### Observaciones

La primera ejecución fue bloqueada por la incidencia INC-001, relacionada con la ausencia de Vite. Después de aplicar la acción correctiva, todos los casos automatizados fueron ejecutados satisfactoriamente.

Las pruebas utilizaron archivos y directorios temporales independientes, evitando modificaciones sobre el almacenamiento original del producto.

Los tiempos individuales corresponden a la duración reportada por Vitest y no sustituyen la evaluación específica de rendimiento establecida en CP-33.

Los resultados favorables constituyen evidencia de cumplimiento de los requisitos evaluados, pero no representan todavía la decisión definitiva de aceptación del producto.