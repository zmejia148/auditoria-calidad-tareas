# Plan de pruebas del sistema de gestión de tareas

## 1. Identificación del documento

- Proyecto: Auditoría de calidad y validación de un gestor de tareas.
- Identificador del plan: PP-001.
- Versión: 1.0.
- Responsable: Zaida Mejía.
- Fecha de elaboración: 5 de diciembre de 2026.
- Estado: Planificado.
- Referencia normativa: ISO/IEC/IEEE 29119.
- Modelo de calidad: ISO/IEC 25010.

## 2. Objetivo

Planificar las actividades de verificación y validación del sistema de gestión de tareas, estableciendo el alcance, la estrategia, los recursos, los riesgos, los criterios de aceptación y las evidencias necesarias para evaluar objetivamente el cumplimiento de los requisitos funcionales y no funcionales definidos.

El proceso de pruebas permitirá identificar defectos, comprobar el comportamiento del sistema ante diferentes condiciones de operación y obtener información suficiente para emitir un dictamen de validación sustentado en resultados verificables.

## 3. Alcance de las pruebas

La evaluación comprenderá las siguientes funcionalidades:

- Creación de tareas con datos válidos.
- Generación de identificadores únicos.
- Consulta individual y general de tareas.
- Actualización de estados.
- Eliminación de tareas.
- Validación de títulos y descripciones.
- Validación de estados e identificadores.
- Persistencia de información mediante archivos JSON.
- Manejo controlado de excepciones.
- Inicialización y recuperación del almacenamiento.
- Medición del tiempo de respuesta.
- Análisis de cobertura de código.
- Revisión de modularidad y mantenibilidad.
- Reproducibilidad de la instalación y ejecución de pruebas.

## 4. Elementos excluidos

No se evaluarán funcionalidades relacionadas con autenticación, interfaces gráficas, servicios web, bases de datos externas, acceso concurrente, sincronización en la nube ni recuperación ante desastres.

Estas exclusiones corresponden al alcance establecido para el producto académico y deberán considerarse al interpretar los resultados de la auditoría.

## 5. Elementos sometidos a prueba

| Componente | Descripción |
| src/validaciones.js | Reglas de validación de entradas. |
| src/gestorTareas.js | Operaciones y lógica de negocio. |
| src/repositorioJSON.js | Persistencia, inicialización y manejo de errores. |
| data/tareas.json | Estructura del almacenamiento principal. |
| package.json | Configuración de dependencias y comandos. |
| vitest.config.js | Configuración del entorno de pruebas y cobertura. |
| package-lock.json | Registro de versiones para instalaciones reproducibles. |
| .npmrc | Configuración local de resolución de dependencias. |

## 6. Estrategia de pruebas

### 6.1. Pruebas estáticas

Se revisará la estructura del código, la separación de responsabilidades, la documentación técnica y la trazabilidad entre requisitos y criterios de aceptación.

También se considerarán los resultados de la comprobación de sintaxis realizada mediante Node.js.

### 6.2. Pruebas unitarias

Se evaluarán las funciones de validación de títulos, descripciones, estados e identificadores de manera independiente.

Se comprobarán entradas válidas, tipos incorrectos, valores límite y excepciones esperadas.

### 6.3. Pruebas de integración

Se comprobará la interacción entre el gestor de tareas, el módulo de validaciones y el repositorio JSON.

Las pruebas utilizarán archivos temporales independientes para evitar modificar los datos originales del proyecto.

### 6.4. Pruebas funcionales

Se evaluarán las operaciones de creación, consulta, actualización y eliminación, comparando los resultados obtenidos con los resultados esperados establecidos en los casos de prueba.

### 6.5. Pruebas negativas y de frontera

Se utilizarán entradas inválidas, títulos vacíos, tipos de datos incorrectos, longitudes fuera de los límites permitidos, estados no reconocidos e identificadores inexistentes.

Se comprobará que las operaciones rechazadas no alteren los datos válidos almacenados.

### 6.6. Pruebas de recuperación

Se verificará el comportamiento del sistema cuando el archivo de almacenamiento no exista, contenga información JSON inválida o presente una estructura incompatible.

Se comprobará que el sistema informe los errores sin sobrescribir automáticamente los archivos dañados durante las operaciones del gestor.

### 6.7. Pruebas de rendimiento

Se medirá el tiempo de consulta de un conjunto de 100 tareas almacenadas mediante 30 repeticiones.

El tiempo promedio deberá ser inferior a 100 milisegundos, de acuerdo con el requisito RNF-03.

### 6.8. Pruebas de regresión

Cuando se identifique y corrija un defecto, se volverán a ejecutar los casos afectados y el conjunto completo de pruebas automatizadas para comprobar que la modificación no introduzca nuevos errores.

### 6.9. Análisis de cobertura

Se utilizará el proveedor V8 de Vitest para medir la cobertura de líneas, sentencias, funciones y ramas del código fuente.

El criterio mínimo establecido será del 90 % en cada una de las cuatro métricas.

## 7. Técnicas de diseño de pruebas

Se aplicarán las siguientes técnicas:

- Partición de equivalencia: clasificación de entradas válidas e inválidas.
- Análisis de valores límite: evaluación de valores mínimos, máximos y cercanos a los límites.
- Pruebas basadas en requisitos: comprobación de las funcionalidades documentadas.
- Pruebas basadas en riesgos: priorización de escenarios que puedan comprometer la integridad y persistencia de la información.
- Pruebas de manejo de excepciones: comprobación de respuestas ante operaciones incorrectas y errores de almacenamiento.

## 8. Entorno de pruebas

| Recurso | Configuración |
| Sistema operativo | Windows |
| Entorno de desarrollo | Visual Studio Code |
| Lenguaje | JavaScript |
| Entorno de ejecución | Node.js v22.21.0 |
| Gestor de paquetes | npm 10.9.4 |
| Control de versiones | Git 2.51.1 |
| Framework de pruebas | Vitest 5.1.1 |
| Herramienta de cobertura | @vitest/coverage-v8 5.1.1 |
| Persistencia | Archivos JSON |
| Terminal | PowerShell |
| Integración continua prevista | GitHub Actions |

Las pruebas automatizadas utilizarán directorios temporales independientes. Los datos utilizados serán ficticios y estarán destinados exclusivamente a la evaluación del producto.

## 9. Responsabilidades

| Actividad | Responsable |
| Definición de requisitos | Zaida Mejía |
| Implementación del producto | Zaida Mejía |
| Diseño de casos de prueba | Zaida Mejía |
| Ejecución de pruebas | Zaida Mejía |
| Registro de evidencias | Zaida Mejía |
| Análisis y corrección de defectos | Zaida Mejía |
| Evaluación de métricas | Zaida Mejía |
| Elaboración del informe de validación | Zaida Mejía |

Debido al carácter individual del laboratorio, la misma responsable participa en el desarrollo y la evaluación. Esta situación representa una limitación respecto a la independencia del proceso de auditoría.

## 10. Criterios de entrada

Antes de comenzar la ejecución formal de pruebas deberán cumplirse las siguientes condiciones:

- Requisitos funcionales y no funcionales documentados.
- Criterios de aceptación establecidos previamente.
- Matriz de calidad y trazabilidad disponible.
- Riesgos iniciales identificados.
- Código fuente implementado.
- Verificación de sintaxis satisfactoria.
- Dependencias instaladas.
- Configuración de Vitest disponible.
- Casos de prueba documentados.
- Datos de prueba preparados.

## 11. Criterios de salida y aceptación

| Indicador | Criterio |
| Tasa de ejecución | 100 % |
| Porcentaje general de aprobación | Mayor o igual al 90 % |
| Cobertura de operaciones básicas | 100 % |
| Aprobación de casos funcionales obligatorios | 100 % |
| Defectos críticos abiertos | 0 |
| Defectos altos abiertos | 0 |
| Cobertura de líneas | Mayor o igual al 90 % |
| Cobertura de sentencias | Mayor o igual al 90 % |
| Cobertura de funciones | Mayor o igual al 90 % |
| Cobertura de ramas | Mayor o igual al 90 % |
| Tiempo promedio de consulta | Inferior a 100 ms |
| Persistencia y recuperación | Casos obligatorios aprobados |
| Trazabilidad | Requisitos relacionados con casos y evidencias |

Los criterios corresponden a los umbrales definidos previamente para el laboratorio y no constituyen valores obligatorios establecidos por las normas internacionales.

## 12. Riesgos del proceso de pruebas

| Riesgo | Medida de control |
| Modificación accidental de datos originales. | Utilizar archivos y directorios temporales. |
| Incompatibilidad de dependencias. | Conservar versiones exactas, package-lock.json y .npmrc. |
| Cobertura insuficiente de escenarios. | Aplicar pruebas positivas, negativas, de frontera y recuperación. |
| Resultados de rendimiento variables. | Realizar 30 repeticiones y documentar el entorno. |
| Dependencia entre casos de prueba. | Preparar y limpiar el almacenamiento de forma independiente. |
| Pérdida de evidencias. | Guardar los resultados en archivos y registrarlos mediante Git. |
| Sesgo durante la evaluación. | Utilizar criterios previamente establecidos y conservar resultados reales. |

## 13. Criterios de suspensión y reanudación

La ejecución podrá suspenderse cuando exista un problema de configuración que impida iniciar las pruebas, un defecto que bloquee la evaluación de varias funcionalidades o un error que comprometa la integridad del entorno de prueba.

Las actividades se reanudarán después de corregir el problema, verificar la disponibilidad del entorno y documentar las acciones realizadas.

## 14. Gestión de defectos

Cada defecto identificado deberá registrarse con la siguiente información:

- Identificador del defecto.
- Caso de prueba relacionado.
- Requisito afectado.
- Descripción del problema.
- Pasos para reproducirlo.
- Resultado esperado.
- Resultado obtenido.
- Severidad.
- Estado.
- Acción correctiva.
- Evidencia de la nueva ejecución.

La severidad se clasificará como crítica, alta, media o baja, considerando el impacto del defecto sobre las funcionalidades, la integridad de la información y el cumplimiento de los requisitos.

No se registrarán defectos ficticios ni se modificarán artificialmente los resultados de las pruebas.

## 15. Evidencias previstas

| Evidencia | Archivo previsto |
| Configuración inicial | evidencias/configuracion-inicial.txt |
| Verificación de sintaxis | evidencias/verificacion-sintaxis.txt |
| Instalación reproducible | evidencias/instalacion-reproducible.txt |
| Primera ejecución de pruebas | evidencias/pruebas-iniciales.txt |
| Ejecución final de pruebas | evidencias/pruebas-finales.txt |
| Análisis de cobertura | evidencias/cobertura.txt |
| Medición de rendimiento | evidencias/rendimiento.txt |
| Registro de defectos | docs/defectos.md |
| Casos de prueba | docs/casos-prueba.md |
| Métricas de evaluación | docs/metricas.md |
| Informe de validación | docs/informe-validacion.md |

## 16. Secuencia de actividades

1. Revisar los requisitos y criterios de aceptación.
2. Diseñar los casos de prueba.
3. Preparar los datos y el entorno de evaluación.
4. Implementar las pruebas automatizadas.
5. Ejecutar las pruebas y registrar los resultados.
6. Identificar y documentar los defectos encontrados.
7. Aplicar correcciones cuando corresponda.
8. Ejecutar pruebas de confirmación y regresión.
9. Obtener métricas de cobertura y rendimiento.
10. Actualizar la matriz de trazabilidad.
11. Evaluar los riesgos residuales.
12. Emitir el dictamen de validación.

## 17. Reflexión crítica

La planificación de pruebas constituye una actividad fundamental para asegurar que la evaluación del software se realice de manera organizada, objetiva y reproducible. La aplicación de los principios de ISO/IEC/IEEE 29119 permite establecer una estructura documental que facilita la identificación de los elementos evaluados, los resultados esperados, los riesgos y las evidencias necesarias para sustentar las decisiones.

Definir los criterios de aceptación antes de ejecutar las pruebas reduce la posibilidad de modificar los objetivos de calidad en función de los resultados obtenidos. Asimismo, la combinación de pruebas funcionales, negativas, de recuperación, rendimiento y cobertura permite evaluar diferentes dimensiones de la calidad del producto.

Sin embargo, una ejecución satisfactoria no garantiza la ausencia total de defectos. Los resultados deben interpretarse considerando el alcance de las pruebas, las condiciones del entorno, los escenarios no evaluados y las limitaciones del producto.

La decisión final de aceptación deberá fundamentarse en evidencias reales, trazables y verificables, en lugar de depender exclusivamente del porcentaje de pruebas aprobadas.