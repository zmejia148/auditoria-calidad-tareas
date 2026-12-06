# Informe final de validación del producto de software

## 1. Identificación del documento

| Elemento | Descripción |
| Identificador | IFV-001 |
| Versión | 1.0 |
| Proyecto | Auditoría de calidad de un gestor de tareas |
| Producto evaluado | Gestor de tareas |
| Autora y responsable | Zaida Mejía |
| Universidad | Universidad Politécnica Salesiana |
| Carrera | Ingeniería de Software |
| Asignatura | Verificación y Validación de Software |
| Unidad | Unidad 4 - Normas internacionales |
| Fecha | 6 de diciembre de 2026 |
| Plan de pruebas asociado | PP-001 |
| Especificación de casos de prueba | ECP-001 |
| Registro de incidencias | RDI-001 |
| Informe de integración continua | ICI-001 |
| Versión del producto | 1.0.0 |
| Commit técnico evaluado | cfa8f4b |

## 2. Objetivo del informe

Determinar el nivel de cumplimiento de los requisitos funcionales y no funcionales del gestor de tareas mediante el análisis de evidencias obtenidas durante las actividades de verificación y validación, considerando los atributos de calidad seleccionados de ISO/IEC 25010 y los principios de planificación, ejecución y documentación de pruebas de ISO/IEC/IEEE 29119.

El informe tiene como finalidad emitir un dictamen sustentado sobre la aceptación del producto dentro del alcance académico establecido, identificar los riesgos residuales y proponer acciones de mejora que contribuyan a su evolución y mantenimiento.

## 3. Alcance de la validación

La evaluación comprende un gestor de tareas desarrollado en JavaScript mediante Node.js, con almacenamiento persistente en archivos JSON y una arquitectura modular basada en la separación de responsabilidades.

Las funcionalidades evaluadas incluyen:

- Creación de tareas con identificadores únicos.
- Consulta general e individual de tareas.
- Actualización de estados.
- Eliminación de tareas.
- Validación de entradas y valores permitidos.
- Manejo de excepciones.
- Persistencia de información.
- Inicialización del almacenamiento.
- Detección de archivos JSON dañados.
- Conservación de información ante errores simulados.
- Rendimiento de las consultas.
- Mantenibilidad de la arquitectura.
- Reproducibilidad de la instalación y ejecución.

Quedan fuera del alcance la interfaz gráfica, autenticación, autorización, acceso concurrente, pruebas de seguridad avanzadas, pruebas de estrés y escalabilidad con grandes volúmenes de información.

## 4. Referentes normativos

### 4.1. ISO/IEC 25010

El modelo de calidad del producto permitió seleccionar cuatro características pertinentes para las necesidades y riesgos identificados:

- Adecuación funcional.
- Fiabilidad.
- Eficiencia de desempeño.
- Mantenibilidad.

Estas características se relacionaron con requisitos verificables, métricas, criterios de aceptación y evidencias mediante una matriz de trazabilidad.

### 4.2. ISO/IEC/IEEE 29119

Se utilizaron los principios de esta familia de normas como referencia para organizar el proceso de pruebas, establecer el alcance, definir casos, registrar resultados, gestionar incidencias y documentar la decisión final de validación.

La aplicación de los estándares tiene un propósito académico. Los umbrales cuantitativos fueron definidos específicamente para el proyecto y no representan porcentajes obligatorios impuestos por las normas.

El presente informe no constituye una certificación formal de conformidad.

## 5. Metodología de evaluación

La auditoría se desarrolló mediante cinco fases:

### Fase A. Definición de requisitos y criterios de calidad

Se identificaron las necesidades del producto, requisitos funcionales y no funcionales, atributos de calidad, riesgos y criterios de aceptación antes de ejecutar las pruebas.

### Fase B. Implementación del producto

Se desarrolló una arquitectura modular compuesta por un gestor de tareas, un módulo de validaciones y un repositorio JSON.

Se incorporaron mecanismos de manejo de excepciones, encapsulación e inyección de dependencias para facilitar la evaluación independiente de los componentes.

### Fase C. Planificación y ejecución de pruebas

Se elaboró un plan de pruebas y una especificación inicial de 36 casos de evaluación.

Se implementaron 32 pruebas automatizadas mediante Vitest y posteriormente se incorporó una prueba complementaria para evaluar una rama de manejo de errores que no había sido cubierta.

### Fase D. Evaluación de métricas

Se analizaron los resultados funcionales, cobertura de código, rendimiento, arquitectura, incidencias y reproducibilidad.

La integración continua permitió repetir las evaluaciones automatizadas en un entorno Linux independiente.

### Fase E. Validación y dictamen

Se consolidaron las evidencias, se analizaron los criterios de aceptación y los riesgos residuales, y se formuló una decisión sobre la aceptación del producto.

## 6. Entornos de evaluación

| Característica | Entorno local | Entorno remoto |
| Sistema operativo | Windows | Linux |
| Arquitectura | x64 | x64 |
| Node.js | 22.21.0 | 22.21.0 |
| Vitest | 5.1.1 | 5.1.1 |
| Vite | 7.3.8 | 7.3.8 |
| Procesador | AMD Ryzen 7 5700G | AMD EPYC 7763 |
| Procesadores lógicos | 16 | 4 |
| Memoria RAM | 15,30 GB | 15,61 GB |
| Herramienta de cobertura | V8 | V8 |

La evaluación en dos entornos permitió obtener evidencia favorable sobre la reproducibilidad de los resultados, aunque no garantiza compatibilidad con todas las plataformas existentes.

## 7. Resultados consolidados de las pruebas

### 7.1. Casos de evaluación

| Indicador | Resultado |
| Casos originales planificados | 36 |
| Casos complementarios | 2 |
| Total consolidado | 38 |
| Casos ejecutados | 38 |
| Casos aprobados según el registro | 38 |
| Casos no aprobados en la evaluación final | 0 |
| Casos bloqueados en la evaluación final | 0 |
| Tasa de ejecución | 100 % |
| Tasa de aprobación | 100 % |

El total incluye 33 pruebas automatizadas mediante Vitest y cinco comprobaciones técnicas correspondientes a rendimiento, arquitectura, cobertura y reproducibilidad.

Las reejecuciones realizadas durante la integración continua no se contabilizan como nuevos casos, debido a que corresponden a comprobaciones repetidas de los escenarios previamente definidos.

### 7.2. Distribución de pruebas automatizadas

| Archivo | Pruebas ejecutadas | Aprobadas |
| gestorTareas.test.js | 17 | 17 |
| validaciones.test.js | 9 | 9 |
| repositorioJSON.test.js | 7 | 7 |
| Total | 33 | 33 |

Las pruebas comprobaron operaciones funcionales, entradas inválidas, valores límite, persistencia, recuperación de información y manejo de errores.

### 7.3. Evolución de la ejecución

La primera ejecución formal no pudo iniciarse debido a una dependencia requerida que no se encontraba instalada.

Después de identificar la ausencia de Vite, se corrigió la configuración de dependencias y se realizó una instalación reproducible mediante npm ci.

La segunda ejecución permitió aprobar las 32 pruebas originales. Posteriormente, se incorporó una prueba complementaria para mejorar la evaluación de las ramas de manejo de errores.

La ejecución final registró 33 pruebas aprobadas, sin fallos ni bloqueos.

Esta evolución demuestra la importancia de conservar las evidencias iniciales y posteriores a las correcciones, en lugar de documentar únicamente los resultados satisfactorios.

## 8. Evaluación de cobertura de código

| Indicador | Cobertura inicial | Cobertura final | Umbral |
| Sentencias | 100 % | 100 % | 90 % |
| Ramas | 96,87 % | 100 % | 90 % |
| Funciones | 100 % | 100 % | 90 % |
| Líneas | 100 % | 100 % | 90 % |

La cobertura inicial permitió identificar una rama no evaluada en repositorioJSON.js, relacionada con el manejo de errores cuando la escritura falla antes de generar el archivo temporal.

Se diseñó la prueba complementaria PC-01 para simular esta condición y comprobar que el sistema comunica el error, conserva la información original y no deja archivos temporales.

Después de incorporar esta prueba, se alcanzaron los siguientes resultados:

| Indicador | Elementos cubiertos | Porcentaje |
| Sentencias | 78/78 | 100 % |
| Ramas | 32/32 | 100 % |
| Funciones | 16/16 | 100 % |
| Líneas | 78/78 | 100 % |

Los resultados fueron reproducidos mediante GitHub Actions.

La cobertura alcanzada supera los umbrales definidos, pero no garantiza que todas las combinaciones de entradas, condiciones ambientales o situaciones de fallo hayan sido evaluadas.

## 9. Evaluación de rendimiento

La prueba CP-33 se diseñó para medir el tiempo de consulta de 100 tareas almacenadas mediante 30 mediciones, después de cinco consultas de calentamiento.

El criterio de aceptación establece un tiempo promedio inferior a 100 ms.

| Indicador | Windows local | GitHub Actions |
| Tareas almacenadas | 100 | 100 |
| Mediciones | 30 | 30 |
| Tiempo mínimo | 0,427400 ms | 0,097594 ms |
| Tiempo máximo | 0,901500 ms | 0,244460 ms |
| Tiempo promedio | 0,587917 ms | 0,108796 ms |
| Mediana | 0,585800 ms | 0,101481 ms |
| Desviación estándar | 0,110839 ms | 0,026173 ms |
| Integridad de datos | Conservada | Conservada |
| Resultado | Aprobado | Aprobado |

Los resultados cumplen el criterio de aceptación en ambos entornos.

La ejecución remota presentó un tiempo promedio aproximadamente un 81,49 % menor respecto al entorno local. Sin embargo, las diferencias de hardware, almacenamiento y condiciones de ejecución impiden atribuir esta variación exclusivamente al sistema operativo.

La evidencia obtenida es válida para el escenario evaluado y no debe generalizarse a condiciones de concurrencia, estrés o grandes volúmenes de información.

## 10. Evaluación de los atributos de calidad

### 10.1. Adecuación funcional

Las operaciones de creación, consulta, actualización y eliminación fueron verificadas mediante casos positivos, negativos y de frontera.

Se comprobó que las entradas válidas generan los resultados esperados y que las entradas inválidas son rechazadas mediante excepciones.

La totalidad de las operaciones básicas cuenta con casos de prueba aprobados.

**Resultado: satisfactorio dentro del alcance evaluado.**

### 10.2. Fiabilidad

Se verificó la conservación de información ante entradas inválidas, errores de escritura simulados y detección de archivos JSON dañados.

Inicialmente, el caso CP-25 permitió comprobar la persistencia mediante nuevas instancias del gestor y del repositorio dentro de un mismo proceso.

Posteriormente, se ejecutó la prueba complementaria PC-02 para verificar la conservación de información entre procesos independientes de Node.js.

El primer proceso, identificado con PID 17092, creó y almacenó una tarea. Después de su finalización, el segundo proceso, identificado con PID 1964, recuperó exactamente la misma información, conservando el identificador, título, descripción y estado.

La prueba finalizó con código de salida 0 y confirmó que el archivo original del proyecto permaneció sin modificaciones.

La evidencia obtenida permite respaldar el cumplimiento del requisito RF-06 y del requisito RNF-02 dentro de las condiciones evaluadas.

No se evaluaron interrupciones abruptas, fallos físicos del almacenamiento ni pérdida de energía.

**Resultado: satisfactorio dentro del alcance y los criterios de aceptación establecidos.**

**Resultado: satisfactorio dentro del alcance y los criterios de aceptación establecidos. La persistencia entre procesos fue verificada mediante PC-02.**

### 10.3. Eficiencia de desempeño

Las mediciones realizadas en los entornos local y remoto registraron tiempos promedio inferiores al límite establecido de 100 ms.

Durante las consultas se conservó la integridad de la información almacenada.

**Resultado: satisfactorio para el volumen de 100 tareas y las condiciones de ejecución definidas.**

### 10.4. Mantenibilidad

La revisión arquitectónica confirmó la existencia de tres módulos con responsabilidades diferenciadas:

- gestorTareas.js: lógica de negocio.
- validaciones.js: reglas de validación.
- repositorioJSON.js: almacenamiento persistente.

Los tres módulos superaron la verificación de sintaxis y alcanzaron los umbrales de cobertura establecidos.

La separación de responsabilidades y la automatización de pruebas proporcionan evidencia favorable de modularidad y capacidad de prueba.

**Resultado: satisfactorio respecto a los criterios seleccionados.**

## 11. Evaluación de los criterios de aceptación

| Persistencia y recuperación | Conservación de datos | Verificada mediante nuevas instancias, procesos independientes y fallos simulados | Cumple |
| Cobertura de operaciones básicas | 100 % | 100 % | Cumple |
| Ejecución de casos planificados | 100 % | 100 % | Cumple |
| Tasa de aprobación | Mínimo 90 % | 100 % | Cumple |
| Casos funcionales obligatorios | 100 % aprobados | 100 % aprobados | Cumple |
| Defectos críticos abiertos | 0 | 0 registrados | Cumple |
| Defectos altos abiertos | 0 | 0 registrados | Cumple |
| Cobertura de sentencias | Mínimo 90 % | 100 % | Cumple |
| Cobertura de ramas | Mínimo 90 % | 100 % | Cumple |
| Cobertura de funciones | Mínimo 90 % | 100 % | Cumple |
| Cobertura de líneas | Mínimo 90 % | 100 % | Cumple |
| Rendimiento promedio | Inferior a 100 ms | 0,587917 ms local | Cumple |
| Separación de responsabilidades | Tres módulos | Tres módulos | Cumple |
| Instalación reproducible | npm ci exitoso | Código de salida 0 | Cumple |
| Ejecución automatizada | npm test exitoso | 33/33 pruebas | Cumple |
| Persistencia y recuperación | Conservación de datos | Verificada mediante nuevas instancias, procesos independientes y fallos simulados | Cumple |
| Trazabilidad | Requisitos vinculados con pruebas y evidencias | Matriz de calidad documentada | Cumple |

La totalidad de los criterios de aceptación establecidos para el alcance académico cuenta con resultados favorables.

La incorporación de la prueba complementaria PC-02 permitió resolver la limitación identificada durante la revisión inicial de las evidencias de persistencia.

La recuperación de información mediante procesos independientes proporciona evidencia adicional del cumplimiento de RF-06 y RNF-02, sin modificar los criterios de aceptación originales.

Los resultados respaldan la aceptación del producto dentro del alcance definido, manteniendo documentados los riesgos residuales y las limitaciones de los escenarios evaluados.

## 12. Gestión de incidencias y defectos

Durante la evaluación se registró la incidencia INC-001, relacionada con la ausencia de la dependencia Vite.

La incidencia fue clasificada con severidad alta debido a que impedía iniciar las pruebas automatizadas.

| Indicador | Cantidad |
| Incidencias registradas | 1 |
| Incidencias corregidas y cerradas | 1 |
| Incidencias abiertas | 0 |
| Defectos críticos abiertos registrados | 0 |
| Defectos altos abiertos registrados | 0 |

La corrección consistió en instalar una versión compatible de Vite, actualizar los archivos de dependencias y verificar nuevamente la instalación y ejecución.

La incidencia correspondió al entorno de pruebas y no a un fallo funcional confirmado del gestor de tareas.

La integración continua presentó adicionalmente una advertencia que no impidió la ejecución satisfactoria. Su contenido completo queda pendiente de revisión, por lo que no se establece una causa definitiva.

La ausencia de defectos abiertos registrados no implica que el producto esté completamente libre de defectos.

## 13. Evaluación de riesgos residuales

| Persistencia entre procesos | Verificada mediante PC-02 después de una finalización normal | Ampliar las pruebas a interrupciones abruptas y fallos físicos del almacenamiento |
| Pérdida de información | No existen copias de seguridad automáticas | Incorporar respaldos y mecanismos de restauración |
| Corrupción del almacenamiento | Se detecta JSON inválido, pero no se reconstruyen automáticamente los datos | Implementar recuperación controlada |
| Acceso concurrente | No evaluado | Incorporar mecanismos de sincronización o almacenamiento transaccional |
| Escalabilidad | Rendimiento evaluado únicamente con 100 tareas | Ampliar progresivamente los escenarios de carga |
| Integridad de registros | Se valida la estructura general del arreglo, pero no todos los atributos de cada registro almacenado | Incorporar validación mediante esquemas |
| Dependencias | Se utilizan versiones fijadas y una configuración especial de npm | Revisar periódicamente compatibilidad y actualizaciones |
| Cobertura de escenarios | El 100 % de cobertura no incluye todas las combinaciones posibles | Ampliar pruebas según los riesgos |
| Persistencia entre procesos | Verificada mediante PC-02 después de una finalización normal | Ampliar las pruebas a interrupciones abruptas y fallos físicos del almacenamiento |

Los riesgos identificados deben considerarse al ampliar el alcance del sistema o utilizarlo en condiciones distintas de las evaluadas.

## 14. Dictamen final de validación

**DICTAMEN: ACEPTABLE.**

El gestor de tareas cumple los criterios de aceptación establecidos para el alcance académico de la auditoría, considerando los atributos de adecuación funcional, fiabilidad, eficiencia de desempeño y mantenibilidad seleccionados del modelo ISO/IEC 25010.

La evaluación consolidada registra 38 casos ejecutados y aprobados, correspondientes a 36 casos originales y dos pruebas complementarias.

Se aprobaron las 33 pruebas automatizadas mediante Vitest y las cinco comprobaciones técnicas adicionales. Se alcanzó el 100 % de cobertura en sentencias, ramas, funciones y líneas, superando los umbrales mínimos establecidos del 90 %.

Las pruebas de rendimiento registraron tiempos promedio de consulta de 0,587917 ms en el entorno local y 0,108796 ms en el entorno remoto, cumpliendo el criterio de aceptación inferior a 100 ms.

La incidencia INC-001, relacionada con las dependencias del entorno de pruebas, fue corregida y cerrada. No se registraron defectos críticos ni altos pendientes.

La ejecución de integración continua correspondiente al commit cfa8f4b confirmó la reproducibilidad de las pruebas automatizadas, cobertura y rendimiento en un entorno Linux independiente.

Adicionalmente, la prueba complementaria PC-02 confirmó localmente la persistencia de información después de finalizar un proceso de Node.js e iniciar otro, resolviendo la limitación identificada durante la revisión inicial del informe.

La evidencia disponible permite emitir un dictamen favorable de aceptación para escenarios controlados de uso individual.

Se mantienen riesgos residuales relacionados con concurrencia, escalabilidad, ausencia de respaldos automáticos, interrupciones abruptas y validación integral de los registros almacenados.

También se mantiene pendiente la revisión detallada de la advertencia no bloqueante registrada en GitHub Actions y la ejecución remota del flujo actualizado que incorpora PC-02.

Estas observaciones no invalidan los resultados obtenidos dentro del alcance académico establecido.

El dictamen no constituye una certificación formal de conformidad con los estándares internacionales ni una autorización para utilizar el producto en entornos productivos de alta criticidad.

## 15. Propuestas de mejora priorizadas

### Mejora 1. Fortalecer la persistencia y recuperación de información

**Prioridad: alta.**

Incorporar validación completa de los registros almacenados, copias de seguridad automáticas, procedimientos de restauración y pruebas de recuperación ante interrupciones abruptas.

Aunque PC-02 confirmó la persistencia después de una finalización normal del proceso, todavía existen escenarios de fallo que no han sido evaluados.

**Justificación:** la información constituye uno de los activos principales del producto. Su pérdida o corrupción puede afectar directamente la utilidad y fiabilidad del sistema.

**Resultado esperado:** reducir el riesgo de pérdida de información y fortalecer la capacidad de recuperación ante condiciones adversas.

### Mejora 2. Ampliar las pruebas de rendimiento y concurrencia

**Prioridad: media.**

Diseñar escenarios con 1.000 y 10.000 tareas, evaluar operaciones de lectura y escritura e incorporar pruebas de acceso simultáneo cuando el alcance funcional lo requiera.

**Justificación:** las mediciones actuales son satisfactorias, pero corresponden a un volumen reducido y a operaciones secuenciales.

**Resultado esperado:** identificar límites de capacidad y determinar si el almacenamiento JSON continúa siendo adecuado o requiere una alternativa transaccional.

### Mejora 3. Fortalecer el mantenimiento preventivo y la automatización

**Prioridad: media.**

Revisar las versiones de las dependencias y acciones de GitHub, analizar las advertencias del entorno, incorporar análisis estático automatizado y ampliar las pruebas de regresión.

**Justificación:** la incidencia inicial demostró que la configuración del entorno puede impedir la ejecución de las pruebas incluso cuando el código fuente no presenta errores de sintaxis.

**Resultado esperado:** mejorar la reproducibilidad, detectar incompatibilidades de manera temprana y reducir el riesgo de regresiones.

## 16. Trazabilidad de las evidencias

| Documento o evidencia | Ubicación |
| Requisitos del producto | docs/requisitos.md |
| Matriz de calidad | docs/matriz-calidad.md |
| Análisis de riesgos | docs/riesgos.md |
| Arquitectura | docs/arquitectura.md |
| Plan de pruebas | docs/plan-pruebas.md |
| Casos de prueba | docs/casos-prueba.md |
| Registro de incidencias | docs/defectos.md |
| Métricas de calidad | docs/metricas.md |
| Integración continua | docs/integracion-continua.md |
| Primera ejecución | evidencias/pruebas-iniciales.txt |
| Reejecución posterior a la corrección | evidencias/pruebas-reejecucion.txt |
| Ejecución final | evidencias/pruebas-finales.txt |
| Cobertura inicial | evidencias/cobertura-inicial.txt |
| Cobertura final | evidencias/cobertura-final.txt |
| Cobertura con umbrales | evidencias/cobertura-umbrales.txt |
| Prueba complementaria | evidencias/prueba-complementaria.txt |
| Rendimiento local | evidencias/rendimiento.txt |
| Revisión arquitectónica | evidencias/revision-arquitectura.txt |
| Instalación final | evidencias/instalacion-final.txt |
| Pruebas remotas | evidencias/ci/ci-pruebas.txt |
| Cobertura remota | evidencias/ci/ci-cobertura.txt |
| Rendimiento remoto | evidencias/ci/ci-rendimiento.txt |
| Resumen de cobertura remota | evidencias/ci/cobertura-resumen-ci.json |
| Configuración de integración continua | .github/workflows/pruebas.yml |
| Script de persistencia entre procesos | tests/persistencia-procesos.js |
| Evidencia de persistencia PC-02 | evidencias/persistencia-procesos.txt |

Repositorio del proyecto:

https://github.com/zmejia148/auditoria-calidad-tareas

Historial de integración continua:

https://github.com/zmejia148/auditoria-calidad-tareas/actions

## 17. Reflexión crítica y aprendizaje

El desarrollo de esta actividad me permitió comprender que la calidad de un producto de software no debe evaluarse únicamente mediante su funcionamiento aparente, sino a través de requisitos verificables, criterios de aceptación, métricas objetivas y evidencias trazables.

La aplicación del modelo ISO/IEC 25010 me permitió relacionar las necesidades del producto con características específicas de calidad. Por otra parte, los principios de ISO/IEC/IEEE 29119 contribuyeron a organizar las actividades de planificación, diseño, ejecución y documentación de pruebas.

Uno de los aprendizajes más relevantes fue identificar la diferencia entre una incidencia del entorno y un defecto funcional del producto. La ausencia inicial de una dependencia impidió ejecutar las pruebas, pero no permitió concluir que la lógica del gestor fuera incorrecta. La investigación de la causa, la corrección y la reejecución fueron necesarias para obtener resultados confiables.

El análisis de cobertura también demostró que una métrica elevada puede ocultar escenarios relevantes que todavía no han sido evaluados. Aunque la cobertura inicial superaba el umbral general, se identificó una rama pendiente relacionada con el manejo de errores. La incorporación de una prueba complementaria permitió fortalecer la evidencia de fiabilidad.

Asimismo, comprendí que obtener el 100 % de cobertura no significa que el producto esté libre de defectos. La calidad depende también de la pertinencia de los casos de prueba, la precisión de las aserciones, la identificación de riesgos y las condiciones en las que se ejecuta el software.

La integración continua permitió reproducir los resultados en un entorno diferente y evidenció la importancia de automatizar las comprobaciones para prevenir regresiones. Sin embargo, las diferencias de rendimiento entre ambos entornos deben interpretarse considerando sus condiciones técnicas.

Finalmente, esta actividad fortaleció mi capacidad para emitir decisiones sustentadas. Un informe de validación debe reconocer tanto los resultados favorables como las limitaciones de la evaluación, evitando afirmaciones que no puedan respaldarse mediante evidencias.

La revisión final del informe también me permitió identificar que una prueba aprobada no necesariamente demuestra el cumplimiento completo de un requisito. El caso CP-25 verificaba la persistencia mediante nuevas instancias, pero no comprobaba la recuperación de información después de finalizar completamente un proceso.

Por esta razón, diseñé y ejecuté la prueba complementaria PC-02, que permitió verificar el comportamiento del producto mediante dos procesos independientes.

Este aprendizaje fortaleció mi comprensión de la trazabilidad y de la necesidad de analizar la suficiencia de las evidencias antes de emitir un dictamen. La decisión final de aceptación no se fundamentó únicamente en los porcentajes obtenidos, sino también en la correspondencia entre los requisitos, los escenarios evaluados y los resultados observados.

## 18. Conclusiones

La auditoría permitió evaluar sistemáticamente el gestor de tareas mediante requisitos verificables, atributos de calidad, criterios de aceptación, casos de prueba y evidencias trazables.

Los 38 casos de evaluación aprobados proporcionaron evidencia favorable respecto al comportamiento funcional, validación de entradas, manejo de errores, persistencia de información, rendimiento y mantenibilidad del producto.

La cobertura del 100 % en los cuatro indicadores evaluados permitió fortalecer la capacidad de prueba de los componentes, sin representar una garantía absoluta de ausencia de defectos.

La integración continua confirmó la reproducibilidad de las pruebas automatizadas, cobertura y rendimiento en un entorno independiente del equipo local.

La prueba complementaria PC-02 permitió comprobar la persistencia de información entre procesos independientes y resolver la limitación identificada durante la revisión inicial del informe.

En consecuencia, se emite un dictamen de ACEPTABLE dentro del alcance académico establecido, considerando el cumplimiento de los criterios de aceptación y la ausencia de defectos críticos o altos abiertos registrados.

Finalmente, se recomienda continuar fortaleciendo la recuperación de información, ampliar los escenarios de rendimiento y mantener actualizadas las herramientas de integración continua para reducir los riesgos asociados a futuras modificaciones del producto.

## 19. Referencias bibliográficas

- ISO/IEC 25010:2023. Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model.
- ISO/IEC/IEEE 29119-1:2022. Software and systems engineering — Software testing — Part 1: General concepts.
- ISO/IEC/IEEE 29119-2:2021. Software and systems engineering — Software testing — Part 2: Test processes.
- ISO/IEC/IEEE 29119-3:2021. Software and systems engineering — Software testing — Part 3: Test documentation.
- ISO/IEC/IEEE 29119-4:2021. Software and systems engineering — Software testing — Part 4: Test techniques.
- Universidad Politécnica Salesiana. Material académico de la asignatura Verificación y Validación de Software, Unidad 4: Normas internacionales.
- Vitest. Documentación oficial. https://vitest.dev/
- GitHub. Documentación oficial de GitHub Actions. https://docs.github.com/actions
- Node.js. Documentación oficial. https://nodejs.org/docs/latest-v22.x/api/

---

**Responsable de la evaluación:** Zaida Mejía.

**Fecha de emisión:** 6 de diciembre de 2026.

**Resultado de validación:** ACEPTABLE.