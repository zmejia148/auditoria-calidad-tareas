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