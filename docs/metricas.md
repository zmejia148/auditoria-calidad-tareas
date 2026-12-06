# Informe de métricas y evaluación de calidad del software

## 1. Identificación del documento

| Elemento | Información |
| Código | IMC-001 |
| Versión | 1.0 |
| Proyecto | Auditoría de calidad del gestor de tareas |
| Asignatura | Verificación y Validación de Software |
| Unidad | Unidad 4 – Normas internacionales |
| Responsable | Zaida Mejía |
| Fecha | 5 de diciembre de 2026 |
| Referencias | ISO/IEC 25010 e ISO/IEC/IEEE 29119 |
| Plan asociado | PP-001 |
| Estado | Evaluación técnica completada |

## 2. Objetivo

Consolidar y analizar las métricas obtenidas durante la evaluación del gestor de tareas, comparando los resultados reales con los criterios de aceptación establecidos previamente.

El informe proporciona evidencia objetiva para determinar el nivel de cumplimiento de los requisitos funcionales y no funcionales, identificar limitaciones y sustentar la posterior decisión de validación del producto.

## 3. Alcance de la medición

La evaluación comprende las operaciones de creación, consulta, actualización de estado y eliminación de tareas, las validaciones de entrada, la persistencia mediante archivos JSON, el manejo de excepciones, la recuperación ante fallos, la cobertura del código, el rendimiento y la arquitectura modular.

Se consideran cuatro atributos del modelo de calidad ISO/IEC 25010:

- Adecuación funcional.
- Fiabilidad.
- Eficiencia de desempeño.
- Mantenibilidad.

Los criterios cuantitativos utilizados fueron definidos específicamente para el alcance académico del proyecto y no representan umbrales obligatorios establecidos por las normas internacionales.

## 4. Entorno de evaluación

| Componente | Configuración |
| Sistema operativo | Windows |
| Arquitectura | x64 |
| Procesador | AMD Ryzen 7 5700G with Radeon Graphics |
| Procesadores lógicos | 16 |
| Memoria RAM reportada | 15,30 GB |
| Node.js | 22.21.0 |
| npm | 10.9.4 |
| Git | 2.51.1.windows.1 |
| Vitest | 5.1.1 |
| Proveedor de cobertura | @vitest/coverage-v8 5.1.1 |
| Vite | 7.3.8 |
| Editor | Visual Studio Code |
| Terminal | PowerShell |

## 5. Métricas de ejecución de pruebas

### 5.1. Distribución de casos

| Categoría | Planificados | Ejecutados | Aprobados | Fallidos |
| Pruebas automatizadas originales | 32 | 32 | 32 | 0 |
| Comprobaciones técnicas originales | 4 | 4 | 4 | 0 |
| Total original | 36 | 36 | 36 | 0 |
| Prueba complementaria PC-01 | 1 | 1 | 1 | 0 |
| Total actualizado | 37 | 37 | 37 | 0 |

Las cuatro comprobaciones técnicas corresponden a rendimiento, arquitectura, cobertura y reproducibilidad.

### 5.2. Tasa de ejecución

Fórmula:

Tasa de ejecución = (Casos ejecutados / Casos planificados) × 100

Planificación original:

(36 / 36) × 100 = 100 %

Evaluación ampliada:

(37 / 37) × 100 = 100 %

Criterio de aceptación: 100 % de ejecución.

Resultado: Cumple.

### 5.3. Tasa de aprobación

Fórmula:

Tasa de aprobación = (Casos aprobados / Casos ejecutados) × 100

Planificación original:

(36 / 36) × 100 = 100 %

Evaluación ampliada:

(37 / 37) × 100 = 100 %

Criterio de aceptación: mínimo 90 % de casos aprobados y 100 % de aprobación de los casos funcionales obligatorios.

Resultado: Cumple.

### 5.4. Tasa de fallos

Fórmula:

Tasa de fallos = (Casos fallidos / Casos ejecutados) × 100

Resultado final:

(0 / 37) × 100 = 0 %

No se registraron casos fallidos ni bloqueados al cierre de la evaluación.

### 5.5. Distribución de pruebas automatizadas

| Archivo | Ejecutadas | Aprobadas | Fallidas |
| gestorTareas.test.js | 17 | 17 | 0 |
| validaciones.test.js | 9 | 9 | 0 |
| repositorioJSON.test.js | 7 | 7 | 0 |
| Total | 33 | 33 | 0 |

La última ejecución de verificación con cobertura finalizó en 351 ms, con código de salida 0.

Este tiempo corresponde a la ejecución de la suite de pruebas y no debe confundirse con el tiempo de respuesta de una operación del producto.

## 6. Métricas de adecuación funcional

### 6.1. Cobertura de operaciones básicas

| Operación | Caso representativo | Resultado |
| Creación de tareas | CP-01 | Aprobado |
| Consulta de tareas | CP-04 y CP-05 | Aprobado |
| Actualización de estado | CP-06 | Aprobado |
| Eliminación de tareas | CP-07 | Aprobado |

Fórmula:

Cobertura funcional = (Operaciones básicas evaluadas / Operaciones básicas requeridas) × 100

Resultado:

(4 / 4) × 100 = 100 %

Criterio de aceptación: 100 %.

Decisión: Cumple.

### 6.2. Evaluación de entradas

Las pruebas negativas y de frontera permitieron verificar el rechazo de títulos vacíos, longitudes superiores a los límites permitidos, tipos de datos incorrectos, estados inválidos e identificadores inexistentes.

Los resultados demostraron que las reglas de validación implementadas responden adecuadamente a los escenarios definidos en la planificación.

## 7. Métricas de fiabilidad

| Escenario | Caso asociado | Resultado |
| Persistencia entre instancias | CP-25 | Aprobado |
| Inicialización de almacenamiento inexistente | CP-26 | Aprobado |
| Detección de JSON dañado | CP-27 | Aprobado |
| Rechazo de estructura incompatible | CP-28 | Aprobado |
| Rechazo de datos de almacenamiento inválidos | CP-29 | Aprobado |
| Conservación de datos ante entradas inválidas | CP-30 | Aprobado |
| Manejo de errores de inicialización | CP-31 | Aprobado |
| Manejo de errores posteriores a la creación del archivo temporal | CP-32 | Aprobado |
| Manejo de errores previos a la creación del archivo temporal | PC-01 | Aprobado |

Total de escenarios de fiabilidad seleccionados: 9.

Escenarios aprobados: 9.

Porcentaje de aprobación: 100 %.

La evaluación confirmó que los mecanismos de almacenamiento y manejo de excepciones conservaron la información original en los escenarios probados.

La prueba de persistencia comprobó la recuperación desde una nueva instancia del gestor y del repositorio. No se realizó una prueba independiente de reinicio completo del proceso o del sistema operativo.

## 8. Métricas de eficiencia de desempeño

### 8.1. Configuración

- Caso: CP-33.
- Requisito: RNF-03.
- Volumen: 100 tareas almacenadas.
- Repeticiones medidas: 30.
- Consultas de calentamiento: 5.
- Operación: consultarTareas().
- Instrumento: performance.now().
- Criterio: tiempo promedio inferior a 100 ms.

### 8.2. Resultados

| Métrica | Valor |
| Tiempo mínimo | 0,427400 ms |
| Tiempo máximo | 0,901500 ms |
| Tiempo promedio | 0,587917 ms |
| Mediana | 0,585800 ms |
| Desviación estándar poblacional | 0,110839 ms |
| Mediciones completadas | 30 |
| Integridad de datos | Conservada |
| Código de salida | 0 |

### 8.3. Margen de cumplimiento

Fórmula:

Margen = Límite de aceptación − Tiempo promedio

Resultado:

100 − 0,587917 = 99,412083 ms

El tiempo promedio obtenido se encuentra aproximadamente un 99,41 % por debajo del límite establecido.

### 8.4. Interpretación

Las 30 consultas registraron tiempos inferiores a 1 ms, demostrando un comportamiento favorable para el volumen de información y las condiciones locales evaluadas.

La integridad del almacenamiento fue conservada durante la ejecución.

Resultado CP-33: Aprobado.

Requisito RNF-03: Cumplido.

Los resultados no representan una evaluación de carga concurrente, estrés, acceso remoto o escalabilidad.

## 9. Métricas de mantenibilidad

### 9.1. Evaluación de arquitectura

| Indicador | Resultado |
| Módulos requeridos | 3 |
| Módulos identificados | 3 |
| Módulos con sintaxis válida | 3 |
| Criterios de arquitectura evaluados | 8 |
| Criterios cumplidos | 8 |
| Cumplimiento de la revisión | 100 % |

La separación de responsabilidades y la inyección del repositorio facilitaron la ejecución de pruebas independientes.

Resultado CP-34: Aprobado.

Requisito RNF-04: Cumplido.

### 9.2. Cobertura inicial y final

| Métrica | Inicial | Final | Criterio mínimo | Decisión |
| Sentencias | 100 % | 100 % | 90 % | Cumple |
| Ramas | 96,87 % | 100 % | 90 % | Cumple |
| Funciones | 100 % | 100 % | 90 % | Cumple |
| Líneas | 100 % | 100 % | 90 % | Cumple |

### 9.3. Cobertura cuantitativa final

| Elemento | Total | Cubiertos | Porcentaje |
| Sentencias | 78 | 78 | 100 % |
| Ramas | 32 | 32 | 100 % |
| Funciones | 16 | 16 | 100 % |
| Líneas | 78 | 78 | 100 % |

### 9.4. Cobertura por módulo

| Módulo | Sentencias | Ramas | Funciones | Líneas |
| gestorTareas.js | 100 % | 100 % | 100 % | 100 % |
| repositorioJSON.js | 100 % | 100 % | 100 % | 100 % |
| validaciones.js | 100 % | 100 % | 100 % | 100 % |
| Total | 100 % | 100 % | 100 % | 100 % |

### 9.5. Mejora de cobertura

La medición inicial permitió identificar una rama no evaluada en repositorioJSON.js.

Se incorporó la prueba complementaria PC-01 para comprobar el comportamiento ante un fallo previo a la creación del archivo temporal.

La cobertura global de ramas aumentó del 96,87 % al 100 %, mientras que la cobertura de ramas del repositorio JSON aumentó del 88,88 % al 100 %.

Las mejoras se obtuvieron sin modificar el código fuente del producto ni reducir los criterios de aceptación.

Resultado CP-35: Aprobado.

Requisito RNF-05: Cumplido.

El porcentaje de cobertura no garantiza por sí mismo la ausencia de defectos ni la evaluación exhaustiva de todas las combinaciones posibles de entradas y condiciones operativas.

## 10. Métricas de defectos e incidencias

### 10.1. Defectos confirmados del producto

| Severidad | Abiertos al cierre |
| Crítica | 0 |
| Alta | 0 |
| Media | 0 |
| Baja | 0 |
| Total | 0 |

No se identificaron defectos funcionales confirmados del producto durante los escenarios evaluados.

### 10.2. Incidencias del entorno

| Identificador | Descripción | Severidad | Estado |
| INC-001 | Ausencia de Vite como dependencia requerida por Vitest. | Alta | Cerrada |

Incidencias registradas: 1.

Incidencias resueltas: 1.

Incidencias abiertas: 0.

Tasa de resolución:

(1 / 1) × 100 = 100 %

La incidencia fue resuelta mediante la instalación explícita de Vite 7.3.8, seguida de una instalación reproducible y una nueva ejecución satisfactoria de las pruebas.

### 10.3. Comparación histórica

| Indicador | Primera ejecución | Reejecución corregida | Evaluación automatizada final |
| Pruebas disponibles | 32 | 32 | 33 |
| Ejecutadas | 0 | 32 | 33 |
| Aprobadas | 0 | 32 | 33 |
| Bloqueadas | 32 | 0 | 0 |
| Código de salida | 1 | 0 | 0 |

La primera ejecución no produjo resultados funcionales debido a una incidencia del entorno. Por tanto, los casos bloqueados no deben clasificarse como defectos funcionales ni como pruebas fallidas del producto.

## 11. Métricas de reproducibilidad

La instalación corregida mediante npm ci finalizó con código de salida 0.

Se instalaron 45 paquetes y se auditaron 46 paquetes, sin vulnerabilidades reportadas por npm en esa ejecución.

Posteriormente, las pruebas automatizadas se ejecutaron satisfactoriamente.

Resultado CP-36: Aprobado en el entorno local evaluado.

Requisito RNF-06: Cumplido localmente.

La verificación mediante integración continua deberá consolidarse antes de finalizar la entrega del repositorio.

## 12. Consolidación de criterios de aceptación

| Criterio | Valor esperado | Resultado | Decisión |
| Ejecución de casos | 100 % | 100 % | Cumple |
| Aprobación general | ≥ 90 % | 100 % | Cumple |
| Casos funcionales obligatorios | 100 % | 100 % | Cumple |
| Cobertura de operaciones básicas | 100 % | 100 % | Cumple |
| Defectos críticos o altos abiertos | 0 | 0 | Cumple |
| Persistencia y recuperación | Escenarios aprobados | Aprobados | Cumple |
| Rendimiento promedio | Inferior a 100 ms | 0,587917 ms | Cumple |
| Arquitectura modular | 3 módulos diferenciados | 3 módulos | Cumple |
| Cobertura de sentencias | ≥ 90 % | 100 % | Cumple |
| Cobertura de ramas | ≥ 90 % | 100 % | Cumple |
| Cobertura de funciones | ≥ 90 % | 100 % | Cumple |
| Cobertura de líneas | ≥ 90 % | 100 % | Cumple |
| Instalación y ejecución reproducibles | Ejecución satisfactoria | Código 0 | Cumple localmente |

## 13. Evidencias y trazabilidad

| Evidencia | Finalidad |
| configuracion-inicial.txt | Identificación del entorno inicial. |
| verificacion-sintaxis.txt | Comprobación inicial de los módulos. |
| instalacion-reproducible.txt | Registro de instalación inicial. |
| pruebas-iniciales.txt | Evidencia de la incidencia de dependencias. |
| instalacion-corregida.txt | Instalación reproducible posterior a la corrección. |
| pruebas-reejecucion.txt | Ejecución satisfactoria de las 32 pruebas originales. |
| cobertura-inicial.txt | Primera medición de cobertura. |
| cobertura-resumen-inicial.json | Resultados cuantitativos iniciales. |
| prueba-complementaria.txt | Ejecución individual de PC-01. |
| cobertura-final.txt | Resultados de cobertura final. |
| cobertura-resumen-final.json | Resumen cuantitativo final. |
| cobertura-verificacion.txt | Confirmación de cobertura y código de salida 0. |
| rendimiento.txt | Mediciones y estadísticas de desempeño. |
| revision-arquitectura.txt | Evidencia de la revisión estática. |

Todas las evidencias indicadas se encuentran en el directorio evidencias/ del proyecto.

## 14. Limitaciones de la evaluación

La evaluación presenta las siguientes limitaciones:

- Ejecución en un único entorno local.
- Ausencia de pruebas de concurrencia y estrés.
- Volumen de rendimiento limitado a 100 tareas.
- Ausencia de evaluación de una interfaz gráfica.
- Ausencia de mecanismos de autenticación y autorización.
- Validación estructural limitada del contenido JSON persistido.
- Ausencia de pruebas de interrupción abrupta del proceso durante la escritura.
- Ausencia de una prueba independiente de reinicio completo del proceso.
- Dependencia de versiones específicas de las herramientas de desarrollo.
- Evaluación realizada sin revisión independiente de otro participante.

Estas limitaciones deben considerarse durante la valoración de riesgos residuales y la formulación del informe final.

## 15. Interpretación general

Los resultados obtenidos evidencian un cumplimiento favorable de los criterios de aceptación establecidos para el gestor de tareas.

La adecuación funcional se sustenta en la ejecución satisfactoria de las operaciones básicas y las validaciones. La fiabilidad se respalda mediante los escenarios de persistencia, conservación de información y manejo de errores.

La eficiencia de desempeño cumple el límite temporal definido para el volumen evaluado, mientras que la mantenibilidad se encuentra respaldada por la arquitectura modular y los resultados de cobertura.

La evaluación proporciona evidencia técnica favorable para recomendar la aceptación del producto dentro del alcance académico. La decisión definitiva deberá formalizarse en el informe de validación, considerando las limitaciones, los riesgos residuales y la reproducibilidad del repositorio.

## 16. Reflexión crítica

La utilización de métricas permitió transformar los resultados de las pruebas en información objetiva y verificable para sustentar una decisión de calidad.

El análisis de cobertura demostró que una suite completamente aprobada todavía puede presentar oportunidades de mejora, como ocurrió con la rama inicialmente no evaluada del repositorio JSON.

La incidencia de dependencias también evidenció la importancia de conservar los registros de ejecución, diferenciar los problemas del entorno de los defectos del producto y comprobar nuevamente el funcionamiento después de una corrección.

La aplicación de los atributos de ISO/IEC 25010 y de los principios de documentación de pruebas de ISO/IEC/IEEE 29119 permitió organizar la evaluación mediante requisitos, criterios, casos, evidencias y decisiones trazables.

Finalmente, se reconoce que los resultados favorables no equivalen a una garantía absoluta de calidad. La aceptación debe limitarse al contexto evaluado y complementarse con nuevas pruebas cuando cambien los requisitos, el entorno o las condiciones de operación.

## Evaluación complementaria mediante integración continua

## Evaluación complementaria mediante integración continua

Como parte de la validación del producto se ejecutó un flujo automatizado mediante GitHub Actions en un entorno Linux independiente del equipo local de desarrollo.

La ejecución correspondiente al commit cfa8f4b finalizó satisfactoriamente en 18 segundos y generó un artefacto con los resultados de evaluación.

### Comparación de métricas

| Indicador | Windows local | GitHub Actions |
| Pruebas aprobadas | 33/33 | 33/33 |
| Tasa de aprobación | 100 % | 100 % |
| Cobertura de sentencias | 100 % | 100 % |
| Cobertura de ramas | 100 % | 100 % |
| Cobertura de funciones | 100 % | 100 % |
| Cobertura de líneas | 100 % | 100 % |
| Tiempo mínimo de consulta | 0,427400 ms | 0,097594 ms |
| Tiempo máximo de consulta | 0,901500 ms | 0,244460 ms |
| Tiempo promedio de consulta | 0,587917 ms | 0,108796 ms |
| Mediana | 0,585800 ms | 0,101481 ms |
| Desviación estándar | 0,110839 ms | 0,026173 ms |
| Integridad de datos | Conservada | Conservada |
| Resultado de rendimiento | Aprobado | Aprobado |

### Interpretación de resultados

Los resultados obtenidos mediante integración continua confirman la reproducibilidad de las pruebas automatizadas y el cumplimiento de los umbrales de cobertura y rendimiento.

La reducción del tiempo promedio de consulta observada en el entorno remoto fue aproximadamente del 81,49 % respecto al entorno local.

Esta diferencia no debe generalizarse, debido a las distintas condiciones de hardware, almacenamiento y ejecución.

La evaluación remota constituye una comprobación complementaria de los casos previamente definidos. Por esta razón, las 33 pruebas reejecutadas no se contabilizan como nuevos casos de prueba.

El total consolidado permanece en 37 casos de evaluación, correspondientes a los 36 casos originales y una prueba complementaria.

### Evidencias adicionales

- evidencias/ci/ci-pruebas.txt
- evidencias/ci/ci-cobertura.txt
- evidencias/ci/ci-rendimiento.txt
- evidencias/ci/cobertura-resumen-ci.json
- docs/integracion-continua.md

La ejecución remota fortalece la evidencia disponible para la decisión final de validación, sin modificar los criterios de aceptación establecidos inicialmente.


## Evaluación complementaria de persistencia entre procesos

### Identificación

El 6 de diciembre de 2026 se ejecutó la prueba complementaria PC-02 para fortalecer la evidencia de cumplimiento del requisito RF-06, relacionado con la persistencia de información después de reiniciar el proceso de ejecución.

La comprobación se realizó mediante un script independiente de Node.js, utilizando un directorio temporal y dos procesos consecutivos.

### Resultados obtenidos

| Indicador | Resultado |
| Procesos independientes ejecutados | 2 |
| Procesos finalizados correctamente | 2 |
| PID del proceso de creación | 17092 |
| PID del proceso de recuperación | 1964 |
| Tareas creadas | 1 |
| Tareas recuperadas correctamente | 1 |
| Integridad de los datos recuperados | Conservada |
| Integridad del almacenamiento original | Conservada |
| Código de salida | 0 |
| Resultado PC-02 | Aprobado |

### Métrica de recuperación de información

La tasa de recuperación se calcula mediante la relación entre la cantidad de tareas recuperadas correctamente y la cantidad de tareas almacenadas durante el escenario evaluado.

Tasa de recuperación = (Tareas recuperadas correctamente / Tareas almacenadas) × 100

Tasa de recuperación = (1 / 1) × 100 = 100 %

El resultado corresponde exclusivamente al escenario de persistencia evaluado y no representa una garantía general de recuperación ante cualquier tipo de fallo.

### Consolidación definitiva de indicadores

| Indicador | Resultado final |
| Casos originales | 36 |
| Casos complementarios | 2 |
| Total de casos evaluados | 38 |
| Casos aprobados | 38 |
| Casos fallidos en la evaluación final | 0 |
| Tasa de ejecución | 100 % |
| Tasa de aprobación | 100 % |
| Pruebas automatizadas mediante Vitest | 33 |
| Comprobaciones técnicas adicionales | 5 |
| Cobertura de sentencias | 100 % |
| Cobertura de ramas | 100 % |
| Cobertura de funciones | 100 % |
| Cobertura de líneas | 100 % |
| Tiempo promedio de consulta local | 0,587917 ms |
| Tiempo promedio de consulta remoto | 0,108796 ms |
| Incidencias corregidas | 1 |
| Incidencias abiertas registradas | 0 |
| Defectos críticos abiertos registrados | 0 |
| Persistencia entre procesos | Verificada localmente |

### Interpretación crítica

La prueba complementaria PC-02 permitió resolver la limitación identificada durante la revisión inicial del informe de validación.

Mientras que CP-25 comprobó la recuperación de información mediante nuevas instancias, PC-02 proporcionó evidencia de conservación de datos después de finalizar completamente un proceso e iniciar otro.

La comprobación fortalece la evaluación de fiabilidad del producto y permite respaldar el requisito de persistencia dentro de las condiciones establecidas.

La prueba se ejecutó localmente en Windows. La ejecución remota inicial de GitHub Actions no incluye PC-02, debido a que esta comprobación fue incorporada posteriormente.

Los resultados no demuestran recuperación ante interrupciones abruptas, fallos físicos del almacenamiento o pérdida de energía.

### Evidencias

- tests/persistencia-procesos.js
- evidencias/persistencia-procesos.txt
- docs/casos-prueba.md
- package.json

La consolidación definitiva asciende a 38 casos aprobados de 38 ejecutados, manteniendo los criterios de aceptación establecidos antes de la evaluación.