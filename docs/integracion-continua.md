# Informe de integración continua

## 1. Identificación del documento

| Elemento | Descripción |
| Identificador | ICI-001 |
| Versión | 1.0 |
| Proyecto | Auditoría de calidad de un gestor de tareas |
| Responsable | Zaida Mejía |
| Fecha de ejecución | 5 de diciembre de 2026, hora de Ecuador |
| Fecha de revisión | 6 de diciembre de 2026 |
| Herramienta | GitHub Actions |
| Rama | main |
| Commit evaluado | cfa8f4b |
| Ejecución | Número 1 |
| Estado | Exitoso |

## 2. Objetivo

Comprobar la reproducibilidad de la instalación, ejecución de pruebas automatizadas, cobertura de código y evaluación de rendimiento del gestor de tareas mediante un entorno de integración continua independiente del equipo local de desarrollo.

## 3. Configuración del flujo

El flujo de integración continua se encuentra definido en el archivo .github/workflows/pruebas.yml.

La configuración permite ejecutar automáticamente las actividades de evaluación cuando se publican cambios en la rama main, se realizan solicitudes de incorporación de cambios hacia dicha rama o se inicia manualmente el flujo.

El entorno remoto utiliza Ubuntu y Node.js 22.21.0. Las dependencias se instalan mediante npm ci, utilizando el archivo package-lock.json y la configuración npm del proyecto.

Se establecieron umbrales mínimos del 90 % para la cobertura de sentencias, ramas, funciones y líneas.

## 4. Resultados de la ejecución

| Actividad | Resultado |
| Obtención del código fuente | Satisfactorio |
| Configuración de Node.js | Satisfactorio |
| Verificación del entorno | Satisfactorio |
| Instalación de dependencias | Satisfactorio |
| Verificación de sintaxis | Satisfactorio |
| Ejecución de pruebas automatizadas | Satisfactorio |
| Evaluación de cobertura | Satisfactorio |
| Evaluación de rendimiento | Satisfactorio |
| Publicación de evidencias | Satisfactorio |

La duración total del flujo fue de 18 segundos, mientras que el trabajo denominado Pruebas y cobertura registró una duración de 15 segundos.

Se generó un artefacto denominado evidencias-auditoria-calidad que contiene los registros de pruebas, cobertura, rendimiento y reportes HTML y JSON.

## 5. Comparación de entornos

| Característica | Entorno local | Entorno remoto |
| Sistema operativo | Windows | Linux |
| Arquitectura | x64 | x64 |
| Node.js | 22.21.0 | 22.21.0 |
| Vitest | 5.1.1 | 5.1.1 |
| Procesador | AMD Ryzen 7 5700G | AMD EPYC 7763 |
| Procesadores lógicos | 16 | 4 |
| Memoria RAM | 15,30 GB | 15,61 GB |

## 6. Resultados de pruebas automatizadas

| Indicador | Local | Remoto |
| Archivos de prueba | 3 | 3 |
| Pruebas ejecutadas | 33 | 33 |
| Pruebas aprobadas | 33 | 33 |
| Pruebas fallidas | 0 | 0 |
| Tasa de aprobación | 100 % | 100 % |

La ejecución remota confirmó los resultados obtenidos localmente, incluyendo los casos originales CP-01 a CP-32 y la prueba complementaria PC-01.

Los resultados proporcionan evidencia favorable de reproducibilidad del producto en dos entornos diferentes.

## 7. Resultados de cobertura

| Indicador | Local | Remoto | Umbral |
| Sentencias | 100 % | 100 % | 90 % |
| Ramas | 100 % | 100 % | 90 % |
| Funciones | 100 % | 100 % | 90 % |
| Líneas | 100 % | 100 % | 90 % |

Los módulos gestorTareas.js, repositorioJSON.js y validaciones.js alcanzaron individualmente el 100 % de cobertura.

La ejecución remota de las pruebas con cobertura registró una duración de 280 ms.

Los resultados superan los umbrales establecidos previamente en los criterios de aceptación.

Sin embargo, una cobertura completa no garantiza que todos los comportamientos posibles hayan sido evaluados ni demuestra la ausencia absoluta de defectos.

## 8. Resultados de rendimiento

La prueba CP-33 se ejecutó utilizando 100 tareas almacenadas, cinco consultas de calentamiento y 30 mediciones del tiempo de consulta.

| Indicador | Local | Remoto |
| Tiempo mínimo | 0,427400 ms | 0,097594 ms |
| Tiempo máximo | 0,901500 ms | 0,244460 ms |
| Tiempo promedio | 0,587917 ms | 0,108796 ms |
| Mediana | 0,585800 ms | 0,101481 ms |
| Desviación estándar | 0,110839 ms | 0,026173 ms |
| Mediciones realizadas | 30 | 30 |
| Integridad de datos | Conservada | Conservada |
| Resultado CP-33 | Aprobado | Aprobado |

El criterio de aceptación establece un tiempo promedio inferior a 100 ms.

Ambos entornos cumplen el criterio definido. El entorno remoto presentó una reducción aproximada del 81,49 % en el tiempo promedio observado respecto al entorno local.

Esta diferencia debe interpretarse considerando las características del hardware, el sistema operativo, las condiciones de ejecución y los mecanismos de almacenamiento. No constituye evidencia suficiente para afirmar que un sistema operativo es intrínsecamente más eficiente que otro.

## 9. Trazabilidad de evidencias

| Evidencia | Ubicación |
| Configuración del flujo | .github/workflows/pruebas.yml |
| Pruebas remotas | evidencias/ci/ci-pruebas.txt |
| Cobertura remota | evidencias/ci/ci-cobertura.txt |
| Rendimiento remoto | evidencias/ci/ci-rendimiento.txt |
| Resumen cuantitativo de cobertura | evidencias/ci/cobertura-resumen-ci.json |
| Historial de ejecución | GitHub Actions, ejecución número 1 |

Repositorio:

https://github.com/zmejia148/auditoria-calidad-tareas

Historial de integración continua:

https://github.com/zmejia148/auditoria-calidad-tareas/actions

## 10. Advertencias y observaciones

La interfaz de GitHub Actions reportó una advertencia durante la ejecución.

La advertencia no impidió la finalización satisfactoria del flujo ni la generación de evidencias.

El contenido completo de dicha advertencia queda pendiente de revisión. Por tanto, no se establece todavía una causa definitiva ni se clasifica como un defecto funcional del producto.

Se recomienda revisar periódicamente las versiones de las acciones utilizadas y sus requisitos de ejecución.

## 11. Relación con los estándares internacionales

La integración continua contribuye a la evaluación de los atributos seleccionados del modelo ISO/IEC 25010, especialmente la adecuación funcional, fiabilidad, eficiencia de desempeño y mantenibilidad.

Asimismo, la conservación de registros de ejecución, resultados cuantitativos y evidencias trazables se relaciona con los principios de documentación y ejecución de pruebas de ISO/IEC/IEEE 29119.

La aplicación de estos principios tiene un propósito académico y no constituye una certificación formal de cumplimiento de las normas.

## 12. Limitaciones

- La evaluación remota corresponde a una ejecución registrada del flujo de integración continua.
- Las pruebas de rendimiento se limitan a un volumen de 100 tareas.
- No se evaluaron escenarios de concurrencia, estrés o escalabilidad.
- La cobertura de código no representa una garantía absoluta de calidad.
- Las diferencias entre los entornos impiden atribuir las variaciones de rendimiento a una única causa.
- Los artefactos de GitHub Actions tienen un periodo de conservación limitado, por lo que los registros principales se incorporan al repositorio.

## 13. Reflexión crítica

La incorporación de integración continua permitió comprobar que los resultados obtenidos durante la evaluación local no dependían exclusivamente del entorno de desarrollo utilizado inicialmente.

La ejecución automatizada en un entorno independiente fortalece la reproducibilidad, facilita la detección temprana de regresiones y proporciona evidencias verificables para sustentar las decisiones de validación.

La comparación de resultados también demuestra la importancia de documentar las condiciones de ejecución. Aunque ambos entornos cumplieron los criterios de aceptación, presentaron diferencias de rendimiento que deben interpretarse considerando sus características técnicas.

La automatización de pruebas y umbrales de cobertura representa un mecanismo preventivo para futuras modificaciones del producto. No obstante, debe complementarse con revisiones de requisitos, análisis de riesgos y nuevas pruebas cuando se amplíe el alcance funcional.

## 14. Conclusión

La ejecución de integración continua correspondiente al commit cfa8f4b finalizó satisfactoriamente.

Se aprobaron las 33 pruebas automatizadas, se alcanzó el 100 % de cobertura en los cuatro indicadores evaluados y se cumplió el criterio de rendimiento establecido.

Los resultados proporcionan evidencia adicional favorable para la validación del gestor de tareas dentro del alcance académico definido.

**Resultado de integración continua: APROBADO.**