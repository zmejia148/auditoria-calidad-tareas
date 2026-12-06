# Identificación y evaluación de riesgos

## 1. Objetivo

Identificar los riesgos que podrían afectar la calidad, integridad, funcionamiento y confiabilidad del sistema de gestión de tareas, estableciendo medidas preventivas y mecanismos de evaluación mediante pruebas.

## 2. Escala de evaluación

La probabilidad y el impacto se evaluarán utilizando una escala de tres niveles:

- Bajo: 1.
- Medio: 2.
- Alto: 3.

El nivel de riesgo se calculará multiplicando la probabilidad por el impacto.

Clasificación:

- Bajo: 1 a 2 puntos.
- Medio: 3 a 4 puntos.
- Alto: 6 a 9 puntos.

## 3. Matriz de riesgos iniciales

| ID | Riesgo | Probabilidad | Impacto | Valor | Nivel |
| R-01 | Pérdida de información almacenada. | 2 | 3 | 6 | Alto |
| R-02 | Registro de tareas con datos inválidos. | 3 | 2 | 6 | Alto |
| R-03 | Corrupción del archivo JSON. | 2 | 3 | 6 | Alto |
| R-04 | Actualización o eliminación incorrecta de tareas. | 2 | 3 | 6 | Alto |
| R-05 | Degradación del tiempo de respuesta. | 2 | 2 | 4 | Medio |
| R-06 | Dificultad de mantenimiento del código. | 2 | 2 | 4 | Medio |
| R-07 | Incompatibilidad de dependencias. | 2 | 2 | 4 | Medio |
| R-08 | Cobertura insuficiente de escenarios de prueba. | 2 | 3 | 6 | Alto |

## 4. Estrategias de mitigación

| Riesgo | Estrategia de mitigación | Evidencia prevista |
| R-01 | Implementar persistencia JSON y verificar la conservación de datos. | Pruebas de persistencia. |
| R-02 | Validar tipos de datos, campos obligatorios y límites permitidos. | Pruebas negativas y de frontera. |
| R-03 | Detectar archivos JSON inválidos y evitar su sobrescritura. | Pruebas de recuperación y manejo de errores. |
| R-04 | Verificar identificadores y estados antes de modificar información. | Pruebas funcionales y negativas. |
| R-05 | Medir el tiempo de respuesta con datos controlados. | Reporte de rendimiento. |
| R-06 | Separar responsabilidades mediante módulos independientes. | Revisión de arquitectura y código. |
| R-07 | Fijar versiones y conservar package-lock.json y .npmrc. | Instalación reproducible mediante npm ci. |
| R-08 | Diseñar casos positivos, negativos, de frontera y recuperación. | Matriz de casos y reporte de cobertura. |

## 5. Seguimiento

Los riesgos serán reevaluados después de la ejecución de las pruebas, considerando los resultados obtenidos, los defectos identificados, las limitaciones del producto y la efectividad de las medidas de mitigación.

Los riesgos residuales serán documentados en la Fase D y considerados para la emisión del dictamen final de validación.

## 6. Reflexión crítica inicial

La identificación temprana de riesgos permite orientar las actividades de verificación y validación hacia los aspectos que podrían generar mayores consecuencias para los usuarios. En este proyecto, la pérdida de información, la corrupción del almacenamiento y la aceptación de datos inválidos representan riesgos prioritarios, debido a que pueden comprometer la integridad y confiabilidad del sistema.

La evaluación de riesgos no debe considerarse una actividad aislada, sino un proceso continuo que debe actualizarse conforme se obtengan evidencias durante el desarrollo y la ejecución de pruebas.

## Evaluación de riesgos residuales

### 1. Objetivo

Determinar los riesgos que permanecen después de la implementación de controles y la ejecución de las pruebas del gestor de tareas.

La valoración residual se realiza cualitativamente, considerando las evidencias obtenidas y las limitaciones del alcance académico.

### 2. Matriz de riesgos residuales

| ID | Riesgo | Control aplicado y evidencia | Probabilidad residual | Impacto residual | Nivel residual |
|---|---|---|---|---|---|
| R-01 | Pérdida de información. | Persistencia JSON, escritura temporal y pruebas de conservación de datos. | Baja | Alto | Medio |
| R-02 | Aceptación de entradas inválidas. | Validaciones centralizadas y pruebas negativas y de frontera. | Baja | Medio | Bajo |
| R-03 | Corrupción del archivo JSON. | Detección de contenido inválido y conservación del archivo durante las operaciones evaluadas. | Baja | Alto | Medio |
| R-04 | Actualización o eliminación incorrecta. | Identificadores únicos y pruebas de operaciones sobre tareas existentes e inexistentes. | Baja | Medio | Bajo |
| R-05 | Degradación del rendimiento. | Evaluación de 100 tareas mediante 30 consultas medidas. | Media | Medio | Medio |
| R-06 | Dificultad de mantenimiento. | Arquitectura modular, inyección de dependencias y cobertura del código. | Baja | Medio | Bajo |
| R-07 | Problemas de dependencias. | Versiones exactas, package-lock.json, configuración npm y corrección de INC-001. | Media | Medio | Medio |
| R-08 | Cobertura insuficiente de escenarios. | 33 pruebas automatizadas y cobertura del 100 % de los elementos contabilizados. | Baja | Medio | Bajo |

### 3. Distribución de riesgos residuales

| Nivel | Cantidad |
|---|---:|
| Alto | 0 |
| Medio | 4 |
| Bajo | 4 |
| Total | 8 |

La ausencia de riesgos residuales altos corresponde a la valoración cualitativa realizada para el alcance académico y no implica ausencia absoluta de riesgos.

### 4. Acciones recomendadas

| Prioridad | Riesgo asociado | Acción propuesta |
|---|---|---|
| Alta | R-01 y R-03 | Implementar copias de seguridad, recuperación controlada y validación individual de los registros JSON. |
| Media | R-05 | Ampliar las pruebas a mayores volúmenes de información y escenarios concurrentes. |
| Media | R-07 | Consolidar la integración continua y revisar periódicamente la compatibilidad y seguridad de las dependencias. |
| Baja | R-02, R-04, R-06 y R-08 | Mantener las pruebas de regresión y ampliar los escenarios cuando se incorporen nuevas funcionalidades. |

### 5. Riesgos y limitaciones adicionales

El producto no incorpora mecanismos de autenticación, autorización, recuperación avanzada ni control de acceso concurrente.

Estas características se encuentran fuera del alcance académico establecido, pero deberían evaluarse antes de considerar una implementación en un entorno de producción.

Asimismo, la escritura mediante archivos temporales reduce determinados riesgos de almacenamiento, pero no garantiza la recuperación frente a interrupciones abruptas del proceso, fallos físicos del dispositivo o pérdida completa del archivo.

La utilización de legacy-peer-deps permitió resolver la instalación, aunque puede ocultar incompatibilidades futuras entre dependencias. Por ello, se recomienda conservar las versiones exactas y revisar el árbol de dependencias ante cualquier actualización.

### 6. Conclusión del análisis

Los controles implementados y los resultados de las pruebas permiten reducir los riesgos identificados inicialmente dentro de las condiciones evaluadas.

Los riesgos residuales de nivel medio requieren seguimiento y representan oportunidades de mejora, pero no constituyen por sí mismos defectos confirmados ni incumplimientos de los criterios de aceptación académicos.

La decisión final de validación deberá considerar estas limitaciones y restringir la aceptación del producto al alcance definido.

### 7. Reflexión crítica

La gestión de riesgos permitió orientar las pruebas hacia escenarios que podían afectar la integridad de la información, la estabilidad del producto y la reproducibilidad de la evaluación.

La aprobación de todos los casos no elimina la necesidad de identificar riesgos residuales, debido a que las pruebas se ejecutaron bajo condiciones específicas y no cubren todos los escenarios posibles.

Por tanto, la valoración de calidad debe considerar tanto los resultados favorables como las incertidumbres que permanecen después de la evaluación.


## Reevaluación del riesgo de persistencia

Fecha: 6 de diciembre de 2026.

La ejecución de la prueba complementaria PC-02 permitió fortalecer el tratamiento del riesgo R-01, relacionado con la pérdida de información.

Se comprobó que una tarea creada mediante un proceso de Node.js permanece almacenada después de su finalización normal y puede recuperarse mediante un segundo proceso independiente.

La prueba verificó la conservación del identificador, título, descripción y estado, así como la integridad del archivo persistente y del almacenamiento original del proyecto.

Resultado: APROBADO.

Evidencia: evidencias/persistencia-procesos.txt.

El riesgo asociado a la persistencia entre procesos se encuentra mitigado dentro del escenario evaluado.

Sin embargo, permanecen riesgos residuales relacionados con interrupciones abruptas, corrupción física del almacenamiento, ausencia de copias de seguridad automáticas y acceso concurrente.

La mitigación obtenida no implica la eliminación absoluta del riesgo de pérdida de información.