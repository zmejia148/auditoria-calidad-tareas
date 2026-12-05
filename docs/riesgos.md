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