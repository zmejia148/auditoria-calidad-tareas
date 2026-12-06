# Matriz de calidad y trazabilidad

## 1. Objetivo

Establecer una relación verificable entre las necesidades de los usuarios, los atributos de calidad de ISO/IEC 25010, los requisitos del sistema, las métricas, los métodos de prueba, las evidencias y las decisiones de aceptación.

## 2. Atributos de calidad seleccionados

### Adecuación funcional

Evalúa la capacidad del sistema para proporcionar las funciones requeridas por los usuarios y producir resultados correctos durante la gestión de tareas.

### Fiabilidad

Evalúa la capacidad del sistema para conservar la información, mantener su integridad y responder de manera controlada ante errores de almacenamiento y operaciones inválidas.

### Eficiencia de desempeño

Evalúa el comportamiento temporal del sistema durante la ejecución de operaciones bajo condiciones de carga definidas.

### Mantenibilidad

Evalúa la facilidad con la que el sistema puede analizarse, modificarse y probarse, considerando la modularidad y la separación de responsabilidades.

## 3. Matriz de trazabilidad

| ID | Necesidad | Atributo | Requisito | Métrica o criterio | Método de prueba | Evidencia prevista | Decisión |
| MC-01 | Registrar actividades. | Adecuación funcional | RF-01 | Creación correcta de tareas válidas. | Prueba funcional positiva. | Resultado Vitest. | Pendiente |
| MC-02 | Consultar actividades. | Adecuación funcional | RF-02 | Recuperación correcta de tareas. | Prueba funcional positiva. | Resultado Vitest. | Pendiente |
| MC-03 | Controlar el avance. | Adecuación funcional | RF-03 | Actualización correcta de estados permitidos. | Prueba funcional positiva. | Resultado Vitest. | Pendiente |
| MC-04 | Eliminar actividades. | Adecuación funcional | RF-04 | Eliminación correcta de tareas existentes. | Prueba funcional positiva. | Resultado Vitest. | Pendiente |
| MC-05 | Evitar datos incorrectos. | Adecuación funcional | RF-05 | Rechazo de entradas inválidas. | Pruebas negativas y de frontera. | Resultado Vitest. | Pendiente |
| MC-06 | Conservar información. | Fiabilidad | RF-06, RNF-02 | Recuperación de datos después del reinicio. | Prueba de integración. | Resultado de persistencia. | Pendiente |
| MC-07 | Controlar errores. | Fiabilidad | RF-07 | Errores controlados sin alterar datos válidos. | Prueba negativa. | Registro de errores. | Pendiente |
| MC-08 | Recuperar el almacenamiento. | Fiabilidad | RF-08 | Inicialización segura y detección de JSON inválido. | Prueba de recuperación. | Resultado de recuperación. | Pendiente |
| MC-09 | Obtener respuestas oportunas. | Eficiencia de desempeño | RNF-03 | Promedio inferior a 100 ms para consultar 100 tareas. | Prueba de rendimiento con 30 repeticiones. | Reporte de rendimiento. | Pendiente |
| MC-10 | Facilitar modificaciones. | Mantenibilidad | RNF-04 | Separación en tres módulos con responsabilidades definidas. | Revisión estática. | Revisión de arquitectura. | Pendiente |
| MC-11 | Facilitar la verificación. | Mantenibilidad | RNF-05 | Cobertura mínima del 90 % en las cuatro métricas. | Análisis de cobertura. | Reporte Vitest Coverage. | Pendiente |
| MC-12 | Reproducir las pruebas. | Mantenibilidad | RNF-06 | Instalación y ejecución reproducibles. | Verificación de instalación y pruebas. | Registro npm ci y npm test. | Pendiente |

## 4. Indicadores generales

| Indicador | Criterio de aceptación |
| Tasa de ejecución | 100 % |
| Porcentaje general de casos aprobados | Mayor o igual al 90 % |
| Cobertura de operaciones básicas | 100 % |
| Aprobación de casos funcionales obligatorios | 100 % |
| Defectos críticos abiertos | 0 |
| Defectos altos abiertos | 0 |
| Cobertura de líneas | Mayor o igual al 90 % |
| Cobertura de ramas | Mayor o igual al 90 % |
| Cobertura de funciones | Mayor o igual al 90 % |
| Cobertura de sentencias | Mayor o igual al 90 % |
| Tiempo promedio de consulta | Inferior a 100 ms |

## 5. Reglas de decisión

**Aceptable:** el producto cumple todos los criterios de aceptación establecidos y no presenta defectos críticos o altos abiertos.

**Aceptable con condiciones:** el producto cumple las funcionalidades obligatorias, no presenta defectos críticos o altos abiertos y mantiene desviaciones menores en criterios secundarios que pueden gestionarse mediante acciones correctivas documentadas.

**Requiere correcciones:** el producto incumple funcionalidades obligatorias, presenta defectos críticos o altos abiertos, compromete la integridad de la información o no alcanza los criterios esenciales de aceptación.

## 6. Reflexión crítica

La aplicación de ISO/IEC 25010 permite transformar las necesidades de los usuarios en características de calidad evaluables mediante criterios objetivos. La matriz de trazabilidad facilita la relación entre los requisitos, las pruebas y las evidencias, evitando que la decisión de aceptación dependa únicamente de percepciones subjetivas.

La cobertura de código se utilizará como indicador complementario de la facilidad de verificación, pero no como evidencia suficiente de mantenibilidad ni como garantía de ausencia de defectos.

Los criterios y umbrales fueron definidos antes de la implementación y ejecución de las pruebas. Las decisiones permanecerán pendientes hasta disponer de evidencias reales que permitan justificar su cumplimiento.

## Consolidación de resultados de la matriz de calidad

Fecha de evaluación: 5 de diciembre de 2026.

Responsable: Zaida Mejía.

### Resultados por requisito

| ID | Requisito | Casos asociados | Resultado observado | Decisión |
| MC-01 | RF-01 | CP-01, CP-02, CP-03, CP-08, CP-12, CP-13 y CP-15 | Creación válida, identificadores únicos, estado inicial y límites permitidos. | Cumple |
| MC-02 | RF-02 | CP-04 y CP-05 | Consulta general e individual satisfactoria. | Cumple |
| MC-03 | RF-03 | CP-06 | Actualización correcta de estados permitidos. | Cumple |
| MC-04 | RF-04 | CP-07 | Eliminación correcta de tareas existentes. | Cumple |
| MC-05 | RF-05 | CP-09 al CP-24 y CP-30, según corresponda | Validaciones, límites y rechazo de entradas incorrectas. | Cumple |
| MC-06 | RF-06 | CP-25 | Recuperación satisfactoria desde una nueva instancia. | Cumple en el escenario evaluado |
| MC-07 | RF-07 | CP-09 al CP-11, CP-14, CP-16 al CP-24, CP-27 al CP-29, CP-31, CP-32 y PC-01 | Excepciones controladas ante entradas y condiciones de almacenamiento inválidas. | Cumple |
| MC-08 | RF-08 | CP-26, CP-27, CP-28 y CP-31 | Inicialización y detección de errores sin sobrescritura del JSON dañado durante las operaciones evaluadas. | Cumple |
| MC-09 | RNF-03 | CP-33 | Tiempo promedio de 0,587917 ms. | Cumple |
| MC-10 | RNF-04 | CP-34 | Tres módulos diferenciados y ocho criterios arquitectónicos aprobados. | Cumple |
| MC-11 | RNF-05 | CP-35 y PC-01 | Cobertura del 100 % en las cuatro métricas. | Cumple |
| MC-12 | RNF-06 | CP-36 | Instalación reproducible y ejecución satisfactoria de las pruebas. | Cumple localmente |

### Requisitos no funcionales transversales

| Requisito | Evidencia | Decisión |
| RNF-01 | Cobertura de las cuatro operaciones básicas y aprobación de los casos funcionales obligatorios. | Cumple |
| RNF-02 | CP-25, CP-27, CP-29, CP-30, CP-32 y PC-01. | Cumple en los escenarios evaluados |

### Consolidación por atributo de calidad

| Atributo ISO/IEC 25010 | Indicador principal | Resultado | Decisión |
| Adecuación funcional | Cobertura de operaciones básicas y aprobación de pruebas funcionales. | 100 % | Cumple |
| Fiabilidad | Persistencia, recuperación y conservación de datos. | Escenarios seleccionados aprobados | Cumple dentro del alcance |
| Eficiencia de desempeño | Tiempo promedio de consulta. | 0,587917 ms | Cumple |
| Mantenibilidad | Arquitectura modular y cobertura. | 3 módulos y 100 % de cobertura | Cumple |

### Evidencias asociadas

- docs/casos-prueba.md.
- docs/metricas.md.
- docs/defectos.md.
- docs/arquitectura.md.
- evidencias/pruebas-reejecucion.txt.
- evidencias/prueba-complementaria.txt.
- evidencias/cobertura-verificacion.txt.
- evidencias/cobertura-resumen-final.json.
- evidencias/rendimiento.txt.
- evidencias/revision-arquitectura.txt.
- evidencias/instalacion-corregida.txt.

### Decisión técnica

Los resultados obtenidos satisfacen los criterios de aceptación definidos para los cuatro atributos de calidad seleccionados dentro del alcance académico.

Se conserva la matriz original como evidencia de que los requisitos, métricas y criterios fueron establecidos antes de la ejecución de las pruebas.

La presente consolidación registra los resultados observados y constituye un insumo para la decisión final de validación, sin modificar retroactivamente los criterios iniciales.


## Actualización de trazabilidad mediante PC-02

| Necesidad | Atributo de calidad | Requisito | Criterio de aceptación | Método de prueba | Evidencia | Decisión |
| Conservar las tareas después de finalizar la aplicación | Fiabilidad | RF-06 | Recuperar la misma información después de finalizar un proceso e iniciar otro | Prueba de integración PC-02 mediante procesos independientes | evidencias/persistencia-procesos.txt | Cumple |
| Preservar la integridad de la información | Fiabilidad | RNF-02 | Conservar los datos persistentes y evitar modificaciones en el almacenamiento original durante la prueba | Comparación automatizada de archivos y registros | evidencias/persistencia-procesos.txt | Cumple |

La prueba complementaria PC-02 fortalece la evidencia asociada a MC-06 y a los criterios de conservación de información.

Los resultados permiten respaldar el requisito de persistencia después de un cierre normal del proceso, sin modificar los requisitos ni los criterios de aceptación originales.

Se mantienen como riesgos residuales las interrupciones abruptas, la ausencia de copias de seguridad automáticas y los posibles fallos físicos del almacenamiento.