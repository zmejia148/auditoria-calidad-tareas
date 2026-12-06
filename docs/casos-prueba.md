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

## Ampliación de la evaluación mediante pruebas complementarias

### 1. Justificación

Durante la medición inicial de cobertura de código se obtuvo un resultado global del 100 % en sentencias, funciones y líneas, mientras que la cobertura de ramas alcanzó el 96,87 %.

El análisis individual de los módulos permitió identificar que repositorioJSON.js presentaba una cobertura de ramas del 88,88 %, correspondiente a ocho de nueve ramas evaluadas.

La rama pendiente se encontraba en la línea 78, dentro del mecanismo de manejo de errores del almacenamiento. Esta condición verifica la existencia de un archivo temporal antes de intentar eliminarlo.

Aunque los resultados globales cumplían los criterios de aceptación definidos inicialmente, se decidió ampliar la evaluación para comprobar el comportamiento del sistema ante un fallo de escritura ocurrido antes de la creación del archivo temporal.

### 2. Especificación de la prueba complementaria PC-01

| Elemento | Descripción |
| Identificador | PC-01 |
| Nombre | Controlar un fallo previo a la creación del archivo temporal. |
| Requisitos asociados | RF-07, RNF-02 y RNF-05. |
| Atributos de calidad | Fiabilidad y mantenibilidad. |
| Tipo de prueba | Negativa y manejo de excepciones. |
| Técnica | Simulación de errores mediante mocks. |
| Prioridad | Alta. |
| Archivo de prueba | tests/repositorioJSON.test.js. |
| Precondición | Existencia de una tarea válida almacenada en un archivo JSON temporal de pruebas. |
| Entrada | Simulación de un fallo en fs.writeFileSync antes de crear el archivo temporal. |
| Resultado esperado | Generación de un error controlado, conservación de los datos originales y ausencia de archivos temporales residuales. |
| Resultado real | El sistema generó la excepción esperada, conservó la información original y no dejó archivos temporales residuales. |
| Estado | Aprobado. |
| Tiempo de ejecución individual | 14 ms. |
| Evidencia | evidencias/prueba-complementaria.txt. |

### 3. Procedimiento de ejecución

1. Crear un repositorio JSON independiente para las pruebas.
2. Registrar una tarea válida.
3. Conservar una copia del contenido original del almacenamiento.
4. Simular un fallo en la función fs.writeFileSync mediante vi.spyOn.
5. Intentar registrar una nueva tarea.
6. Comprobar que el sistema genera la excepción esperada.
7. Restablecer el funcionamiento original de la función simulada.
8. Comparar el contenido del archivo con su estado anterior.
9. Verificar que la tarea original permanece almacenada.
10. Comprobar que no existen archivos temporales residuales.

### 4. Resultado de la ejecución individual

La prueba complementaria PC-01 fue ejecutada satisfactoriamente mediante Vitest 5.1.1.

Se obtuvo una prueba aprobada, mientras que las 32 pruebas originales fueron omitidas intencionalmente mediante el filtro de ejecución.

La ejecución individual finalizó con código de salida 0.

### 5. Resultado de la ejecución global

Después de incorporar la prueba complementaria, se ejecutó nuevamente el conjunto completo de pruebas automatizadas con cobertura habilitada.

| Archivo | Pruebas ejecutadas | Aprobadas | Fallidas |
| gestorTareas.test.js | 17 | 17 | 0 |
| validaciones.test.js | 9 | 9 | 0 |
| repositorioJSON.test.js | 7 | 7 | 0 |
| Total | 33 | 33 | 0 |

Se obtuvo un porcentaje de aprobación del 100 %.

### 6. Consolidación del caso CP-35

| Métrica | Criterio de aceptación | Resultado inicial | Resultado final | Decisión |
| Sentencias | ≥ 90 % | 100 % | 100 % | Cumple |
| Ramas | ≥ 90 % | 96,87 % | 100 % | Cumple |
| Funciones | ≥ 90 % | 100 % | 100 % | Cumple |
| Líneas | ≥ 90 % | 100 % | 100 % | Cumple |

Resultado definitivo de CP-35: Aprobado.

Requisito RNF-05: Cumplido.

### 7. Evidencias asociadas

- evidencias/cobertura-inicial.txt.
- evidencias/cobertura-resumen-inicial.json.
- evidencias/prueba-complementaria.txt.
- evidencias/cobertura-final.txt.
- evidencias/cobertura-resumen-final.json.

### 8. Control de la planificación

Se conservaron los 36 casos definidos originalmente, incorporando PC-01 como una prueba complementaria derivada del análisis de cobertura.

El conjunto actualizado comprende 33 pruebas automatizadas y cuatro comprobaciones técnicas, para un total de 37 casos de evaluación.

La ampliación no modificó los criterios de aceptación originales ni requirió cambios en los módulos funcionales del producto.

### 9. Reflexión crítica

El análisis de cobertura permitió identificar una oportunidad de mejora que no era evidente al considerar únicamente el porcentaje de pruebas aprobadas.

La incorporación de una prueba complementaria fortaleció la evaluación de los mecanismos de recuperación y conservación de información ante fallos de almacenamiento.

Esta actividad demuestra que las métricas de cobertura pueden orientar la selección de nuevos escenarios de prueba y contribuir a una evaluación más profunda de la calidad del software.

Sin embargo, alcanzar el 100 % de cobertura no garantiza que el producto esté completamente libre de defectos, puesto que pueden existir combinaciones de entradas, condiciones ambientales y escenarios operativos que no hayan sido considerados durante la evaluación.

## Consolidación de la prueba de rendimiento CP-33

### 1. Identificación

- Identificador: CP-33.
- Requisito asociado: RNF-03.
- Atributo de calidad: eficiencia de desempeño.
- Fecha de ejecución: 5 de diciembre de 2026.
- Responsable: Zaida Mejía.
- Archivo de prueba: tests/rendimiento.js.
- Comando de ejecución: npm run performance.
- Evidencia: evidencias/rendimiento.txt.

### 2. Entorno de ejecución

| Componente | Característica |
| Sistema operativo | Windows |
| Arquitectura | x64 |
| Procesador | AMD Ryzen 7 5700G with Radeon Graphics |
| Procesadores lógicos | 16 |
| Memoria RAM reportada | 15,30 GB |
| Node.js | 22.21.0 |
| Herramienta de medición | performance.now() |

### 3. Configuración de la prueba

La evaluación consistió en almacenar 100 tareas válidas en un repositorio JSON independiente y ejecutar 30 consultas consecutivas para medir el tiempo de respuesta de la operación consultarTareas().

Antes de realizar las mediciones se ejecutaron cinco consultas de calentamiento, las cuales no fueron consideradas en los resultados estadísticos.

La preparación de los datos y la impresión de los resultados quedaron fuera del intervalo de medición de cada consulta.

### 4. Criterio de aceptación

El tiempo promedio de consulta de las 100 tareas almacenadas debe ser inferior a 100 milisegundos, conforme al requisito RNF-03 definido durante la planificación.

Adicionalmente, se verificó que las consultas conservaran la integridad de la información y que se completaran las 30 mediciones previstas.

### 5. Resultados obtenidos

| Métrica | Resultado |
| Tareas consultadas | 100 |
| Mediciones realizadas | 30 |
| Tiempo mínimo | 0,427400 ms |
| Tiempo máximo | 0,901500 ms |
| Tiempo promedio | 0,587917 ms |
| Mediana | 0,585800 ms |
| Desviación estándar | 0,110839 ms |
| Límite de aceptación | 100 ms |
| Margen respecto al límite | 99,412083 ms |
| Integridad de datos | Conservada |
| Código de salida | 0 |

### 6. Resultado real y decisión

El gestor de tareas ejecutó correctamente las 30 consultas planificadas y obtuvo un tiempo promedio de respuesta de 0,587917 milisegundos.

Este resultado se encuentra aproximadamente un 99,41 % por debajo del límite máximo establecido.

La comparación del contenido del archivo JSON antes y después de las consultas confirmó que la información almacenada no fue modificada.

Asimismo, el directorio temporal utilizado durante la evaluación fue eliminado correctamente y el archivo original data/tareas.json conservó su contenido inicial.

Resultado del caso CP-33: Aprobado.

Estado del requisito RNF-03: Cumplido.

### 7. Limitaciones

Los resultados corresponden a un entorno local, con un volumen de 100 tareas y consultas secuenciales.

No se evaluaron escenarios de concurrencia, grandes volúmenes de información, acceso remoto ni condiciones de saturación del sistema.

Por tanto, los resultados no deben generalizarse a escenarios operativos diferentes de los definidos en la planificación.

### 8. Reflexión crítica

La evaluación de rendimiento permitió comprobar objetivamente que el gestor de tareas cumple el criterio de eficiencia de desempeño establecido antes de la ejecución de las pruebas.

El uso de múltiples mediciones y estadísticas descriptivas permitió obtener una valoración más representativa que una única ejecución.

La conservación de la integridad de los datos también evidenció que la operación de consulta no introdujo modificaciones no deseadas en el almacenamiento.

Sin embargo, la arquitectura basada en archivos JSON podría presentar limitaciones al incrementar significativamente el volumen de información o incorporar múltiples usuarios concurrentes. Por ello, se recomienda ampliar las pruebas de rendimiento en futuras versiones del producto.

## Consolidación de la revisión de arquitectura CP-34

### 1. Identificación

- Identificador: CP-34.
- Requisito asociado: RNF-04.
- Atributo de calidad: mantenibilidad.
- Técnica: revisión estática del código fuente y documentación.
- Responsable: Zaida Mejía.
- Fecha de ejecución: 5 de diciembre de 2026.
- Evidencia: evidencias/revision-arquitectura.txt.

### 2. Objetivo

Comprobar que el gestor de tareas presenta una arquitectura modular, con responsabilidades diferenciadas para la lógica de negocio, la validación de entradas y la persistencia de información, facilitando su mantenimiento y evaluación independiente.

### 3. Lista de comprobación arquitectónica

| ID | Criterio | Evidencia observada | Resultado |
| ARQ-01 | Existencia de tres módulos diferenciados. | Se identificaron tres archivos JavaScript en src/. | Cumple |
| ARQ-02 | Separación de la lógica de negocio. | GestorTareas implementa las operaciones CRUD. | Cumple |
| ARQ-03 | Centralización de las validaciones. | validaciones.js contiene las reglas de título, descripción, estado e identificador. | Cumple |
| ARQ-04 | Separación de la persistencia. | RepositorioJSON administra la inicialización, lectura y escritura de archivos. | Cumple |
| ARQ-05 | Inyección de dependencias. | El constructor de GestorTareas permite recibir un repositorio externo. | Cumple |
| ARQ-06 | Manejo controlado de excepciones. | Se utilizan excepciones y mensajes descriptivos ante entradas inválidas y errores de almacenamiento. | Cumple |
| ARQ-07 | Sintaxis válida. | Los tres módulos finalizaron node --check con código de salida 0. | Cumple |
| ARQ-08 | Correspondencia entre diseño e implementación. | La estructura del código coincide con los componentes descritos en docs/arquitectura.md. | Cumple |

### 4. Resultados

Se verificó la existencia de los tres módulos previstos en la arquitectura del producto. Todos superaron la comprobación de sintaxis y presentan responsabilidades diferenciadas.

La revisión confirmó que el gestor delega las validaciones y las operaciones de persistencia en componentes especializados, evitando concentrar todas las responsabilidades en un único archivo.

La posibilidad de inyectar un repositorio independiente facilita la ejecución de pruebas automatizadas sin modificar el almacenamiento original.

Criterios de arquitectura cumplidos: 8 de 8.

Porcentaje de cumplimiento: 100 %.

Resultado del caso CP-34: Aprobado.

Estado del requisito RNF-04: Cumplido.

### 5. Limitaciones

La revisión arquitectónica no constituye una certificación formal del producto ni garantiza que la arquitectura sea adecuada para cualquier escenario de producción.

El almacenamiento mediante archivos JSON presenta limitaciones relacionadas con el acceso concurrente, la escalabilidad, la recuperación avanzada y la validación exhaustiva de registros persistidos.

La evaluación fue realizada dentro del alcance académico definido y sin una revisión independiente por parte de otro evaluador.

### 6. Reflexión crítica

La revisión estática permitió complementar los resultados de las pruebas dinámicas mediante el análisis de la organización interna del producto.

La separación de responsabilidades y la inyección de dependencias contribuyeron a facilitar la evaluación de escenarios normales, negativos y de recuperación.

Sin embargo, la mantenibilidad debe evaluarse de manera continua, considerando tanto la estructura del código como su capacidad de adaptación a nuevos requisitos y condiciones operativas.

---

## Consolidación global de los casos de evaluación

| Categoría | Planificados | Ejecutados | Aprobados | Fallidos |
| Pruebas automatizadas originales | 32 | 32 | 32 | 0 |
| Comprobaciones técnicas originales | 4 | 4 | 4 | 0 |
| Total de la planificación original | 36 | 36 | 36 | 0 |
| Prueba complementaria PC-01 | 1 | 1 | 1 | 0 |
| Total actualizado | 37 | 37 | 37 | 0 |

Tasa de ejecución final: 100 %.

Tasa de aprobación final: 100 %.

Casos pendientes: 0.

Casos bloqueados al cierre: 0.

Defectos críticos o altos abiertos: 0.

La incidencia inicial de dependencias INC-001 fue corregida y cerrada mediante la instalación explícita de Vite y la posterior ejecución satisfactoria de las pruebas.

Los resultados corresponden al estado final de los casos de evaluación y no a la suma de todas las ejecuciones históricas.

La totalidad de los casos planificados y complementarios cuenta con resultados favorables dentro del alcance establecido.


## Prueba complementaria PC-02: Persistencia entre procesos independientes

### Identificación del caso

| Elemento | Descripción |
| Identificador | PC-02 |
| Nombre | Persistencia entre procesos independientes de Node.js |
| Requisitos asociados | RF-06 y RNF-02 |
| Atributo ISO/IEC 25010 | Fiabilidad |
| Riesgo asociado | R-01: pérdida de información |
| Tipo de prueba | Integración y persistencia |
| Prioridad | Alta |
| Método de ejecución | Script automatizado independiente |
| Archivo | tests/persistencia-procesos.js |
| Comando | npm run persistence |
| Fecha de ejecución | 6 de diciembre de 2026 |
| Hora local | 15:34:19 |
| Responsable | Zaida Mejía |

### Objetivo

Comprobar que la información almacenada mediante el repositorio JSON permanece disponible después de finalizar completamente un proceso de Node.js e iniciar un segundo proceso independiente.

Esta prueba complementa el caso CP-25, que verificó la persistencia mediante nuevas instancias del gestor y del repositorio dentro del mismo proceso.

### Precondiciones

- Node.js 22.21.0 instalado.
- Módulos del gestor de tareas disponibles.
- Archivo original data/tareas.json disponible.
- Directorio temporal independiente para la ejecución.
- Permisos de lectura y escritura en el directorio temporal.

### Datos de entrada

| Campo | Valor |
| Título | Verificar persistencia |
| Descripción | Informacion conservada entre procesos |
| Estado inicial | pendiente |
| Identificador | Generado automáticamente mediante UUID |

### Procedimiento

1. Crear un directorio temporal independiente del almacenamiento original.
2. Registrar el contenido inicial del archivo data/tareas.json.
3. Iniciar un primer proceso de Node.js.
4. Crear una tarea con datos válidos.
5. Registrar el identificador del proceso y los datos de la tarea.
6. Finalizar completamente el primer proceso.
7. Comprobar que la tarea permanece almacenada en el archivo JSON temporal.
8. Iniciar un segundo proceso independiente de Node.js.
9. Recuperar las tareas almacenadas.
10. Comparar los datos recuperados con los datos originales.
11. Verificar que el archivo persistente no fue modificado durante la consulta.
12. Comprobar que los datos originales del proyecto permanecen sin cambios.
13. Eliminar el directorio temporal y registrar el resultado.

### Resultado esperado

El segundo proceso debe recuperar exactamente la misma tarea creada por el primer proceso, conservando su identificador, título, descripción y estado.

El archivo JSON original del proyecto debe permanecer sin modificaciones y la ejecución debe finalizar con código de salida 0.

### Resultado real

| Indicador | Resultado obtenido |
| PID del primer proceso | 17092 |
| PID del segundo proceso | 1964 |
| Identificador de la tarea | ee9ba17b-d101-4363-bca7-8eae8d5979bb |
| Identificador recuperado | Conservado |
| Título recuperado | Conservado |
| Descripción recuperada | Conservada |
| Estado recuperado | Conservado |
| Archivo persistente | Conservado |
| Datos originales del proyecto | Sin cambios |
| Directorio temporal | Eliminado |
| Código de salida | 0 |
| Resultado PC-02 | APROBADO |

### Evidencia

- tests/persistencia-procesos.js
- evidencias/persistencia-procesos.txt
- package.json

### Interpretación

La ejecución confirmó que la información permanece almacenada después de finalizar normalmente un proceso de Node.js y recuperarse desde un proceso independiente.

Los resultados fortalecen la evidencia de cumplimiento de RF-06 y RNF-02, particularmente respecto a la persistencia de información entre procesos.

No se evaluaron interrupciones abruptas, fallos físicos del almacenamiento ni pérdida de energía.

### Estado final

**APROBADO.**

## Consolidación definitiva de casos de evaluación

| Indicador | Cantidad |
| Casos originales | 36 |
| Casos complementarios | 2 |
| Total de casos de evaluación | 38 |
| Pruebas automatizadas mediante Vitest | 33 |
| Comprobaciones técnicas adicionales | 5 |
| Casos ejecutados | 38 |
| Casos aprobados | 38 |
| Casos fallidos en la evaluación final | 0 |
| Casos bloqueados en la evaluación final | 0 |
| Tasa de ejecución | 100 % |
| Tasa de aprobación | 100 % |

La incorporación de PC-02 no modifica el número de pruebas ejecutadas mediante Vitest, debido a que corresponde a un script automatizado independiente.

Las cinco comprobaciones técnicas adicionales corresponden a CP-33, CP-34, CP-35, CP-36 y PC-02.

Este registro actualiza la consolidación anterior de 37 casos, conservándola como parte del historial de evaluación.