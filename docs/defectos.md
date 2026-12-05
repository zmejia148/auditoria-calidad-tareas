# Registro de defectos e incidencias

## 1. Identificación del documento

- Proyecto: Auditoría de calidad y validación de un gestor de tareas.
- Identificador: RDI-001.
- Versión: 1.1.
- Responsable: Zaida Mejía.
- Fecha: 5 de diciembre de 2026.
- Plan de pruebas asociado: PP-001.
- Referencia normativa: ISO/IEC/IEEE 29119.
- Estado: Actualizado después de la reevaluación.

## 2. Objetivo

Registrar, clasificar y realizar el seguimiento de los defectos e incidencias identificados durante la evaluación del producto de software, garantizando la trazabilidad entre los requisitos, los casos de prueba, las evidencias, las acciones correctivas y los resultados de las reevaluaciones.

## 3. Clasificación de severidad

| Severidad | Descripción |
| Crítica | Problema que provoca pérdida grave de información o impide el funcionamiento de las operaciones esenciales del producto. |
| Alta | Problema que afecta significativamente una funcionalidad importante o bloquea la ejecución del proceso de evaluación. |
| Media | Problema que afecta parcialmente el comportamiento esperado, pero permite continuar con otras operaciones. |
| Baja | Problema menor que no compromete las funcionalidades esenciales ni la integridad de los datos. |

## 4. Estados de seguimiento

- Abierto: incidencia identificada y pendiente de resolución.
- En análisis: se está investigando su causa.
- Corregido: se ha aplicado una acción correctiva.
- En reevaluación: se está verificando la efectividad de la corrección.
- Cerrado: la corrección ha sido comprobada mediante evidencia.
- Reabierto: el problema persiste después de la corrección.

## 5. Registro general de incidencias

| ID | Descripción | Tipo | Severidad | Estado | Requisito asociado |
| INC-001 | Dependencia Vite no encontrada durante el inicio de Vitest. | Entorno de pruebas | Alta | Cerrado | RNF-06 |

## 6. Detalle de la incidencia INC-001

### 6.1. Identificación

- Identificador: INC-001.
- Fecha de detección: 5 de diciembre de 2026.
- Fecha de cierre: 5 de diciembre de 2026.
- Responsable: Zaida Mejía.
- Tipo: incidencia técnica del entorno de pruebas.
- Severidad: Alta.
- Prioridad: Alta.
- Estado: Cerrado.
- Requisito asociado: RNF-06.
- Caso directamente relacionado: CP-36.
- Casos inicialmente bloqueados: CP-01 al CP-32.
- Riesgo relacionado: R-07, dependencias y reproducibilidad.

### 6.2. Descripción

Durante la primera ejecución formal de las pruebas automatizadas, Vitest presentó un error de inicio debido a que no pudo localizar el paquete Vite.

Aunque la instalación inicial de dependencias mediante npm ci había finalizado con código de salida 0, el entorno no disponía de todos los componentes necesarios para iniciar la ejecución de las pruebas.

### 6.3. Entorno de detección

- Sistema operativo: Windows.
- Editor: Visual Studio Code.
- Terminal: PowerShell.
- Node.js: 22.21.0.
- npm: 10.9.4.
- Vitest: 5.1.1.
- Proveedor de cobertura: @vitest/coverage-v8 5.1.1.

### 6.4. Pasos para reproducir

1. Utilizar la configuración del proyecto anterior a la corrección.
2. Acceder al directorio raíz del proyecto.
3. Instalar las dependencias mediante npm ci.
4. Ejecutar npm test con el reportador verbose.
5. Observar el resultado de inicio de Vitest.

### 6.5. Resultado esperado

Vitest debe iniciar correctamente, identificar los tres archivos de prueba y ejecutar los 32 casos automatizados definidos en la especificación de casos de prueba.

### 6.6. Resultado obtenido inicialmente

La ejecución se interrumpió antes de iniciar los casos de prueba y presentó el siguiente mensaje:

Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'vite'.

El proceso finalizó con código de salida 1 y los 32 casos quedaron bloqueados.

### 6.7. Análisis de la causa

Mediante el comando npm list vite se confirmó que Vite no se encontraba instalado.

Posteriormente, se consultaron las dependencias pares de Vitest 5.1.1 mediante npm view, identificando que esta herramienta requiere una versión compatible de Vite.

La configuración legacy-peer-deps=true, utilizada para resolver una incidencia anterior del gestor de dependencias npm, explica la probable omisión de la instalación automática de esta dependencia par.

La causa inmediata confirmada fue la ausencia de Vite en el entorno de ejecución.

### 6.8. Impacto

La incidencia bloqueó temporalmente la ejecución de los 32 casos automatizados e impidió obtener métricas de aprobación y cobertura durante el primer intento.

No se identificaron pérdidas de información ni alteraciones del archivo original data/tareas.json.

El problema correspondió al entorno de evaluación y no constituyó un defecto funcional confirmado del gestor de tareas.

### 6.9. Acción correctiva aplicada

Se realizaron las siguientes actividades:

1. Verificación de las dependencias instaladas.
2. Consulta de las dependencias pares requeridas por Vitest.
3. Verificación de compatibilidad entre Vite 7 y Node.js 22.21.0.
4. Instalación explícita de Vite mediante el comando:

   npm install --save-dev --save-exact vite@7 --legacy-peer-deps

5. Incorporación de Vite 7.3.8 como dependencia de desarrollo.
6. Actualización de package.json y package-lock.json.
7. Instalación limpia mediante npm ci.
8. Verificación de las versiones instaladas.
9. Reevaluación de los 32 casos automatizados.

No fue necesario modificar los módulos funcionales del producto ni los casos de prueba para resolver esta incidencia.

### 6.10. Resultado de la reevaluación

La instalación corregida mediante npm ci finalizó satisfactoriamente con código de salida 0.

Se instalaron 45 paquetes y se auditaron 46 paquetes, sin vulnerabilidades reportadas por npm en dicha ejecución.

Vitest inició correctamente y ejecutó los tres archivos de prueba.

| Archivo | Casos ejecutados | Aprobados | Fallidos |
| gestorTareas.test.js | 17 | 17 | 0 |
| validaciones.test.js | 9 | 9 | 0 |
| repositorioJSON.test.js | 6 | 6 | 0 |
| Total | 32 | 32 | 0 |

La ejecución registró una duración total de 387 ms y finalizó con código de salida 0.

El archivo original data/tareas.json permaneció intacto, conservando su contenido inicial.

### 6.11. Evidencias asociadas

| Evidencia | Descripción |
| evidencias/configuracion-inicial.txt | Configuración inicial del entorno. |
| evidencias/instalacion-reproducible.txt | Instalación previa a la corrección. |
| evidencias/pruebas-iniciales.txt | Registro del error y código de salida 1. |
| evidencias/instalacion-corregida.txt | Instalación limpia posterior a la incorporación de Vite. |
| evidencias/pruebas-reejecucion.txt | Ejecución satisfactoria de los 32 casos y código de salida 0. |
| package.json | Declaración explícita de las dependencias. |
| package-lock.json | Registro de las versiones resueltas de las dependencias. |

### 6.12. Criterio de cierre

La incidencia se considera resuelta debido a que:

- La dependencia faltante fue incorporada correctamente.
- La instalación limpia mediante npm ci finalizó con código de salida 0.
- Vitest inició sin errores.
- Los 32 casos automatizados fueron ejecutados y aprobados.
- No se identificaron alteraciones del almacenamiento original.
- Las evidencias de detección y reevaluación se conservaron.

Estado final: Cerrado.

## 7. Comparación de resultados

| Indicador | Primera ejecución | Reevaluación |
| Casos automatizados planificados | 32 | 32 |
| Casos ejecutados | 0 | 32 |
| Casos aprobados | 0 | 32 |
| Casos fallidos | 0 | 0 |
| Casos bloqueados | 32 | 0 |
| Tasa de ejecución | 0 % | 100 % |
| Porcentaje de aprobación | No calculable | 100 % |
| Código de salida | 1 | 0 |
| Incidencias abiertas del entorno | 1 | 0 |
| Defectos funcionales confirmados | 0 | 0 |

## 8. Estado de defectos e incidencias por severidad

| Severidad | Detectados | Cerrados | Abiertos |
| Crítica | 0 | 0 | 0 |
| Alta | 1 | 1 | 0 |
| Media | 0 | 0 | 0 |
| Baja | 0 | 0 | 0 |
| Total | 1 | 1 | 0 |

La incidencia de severidad alta corresponde exclusivamente al entorno de pruebas. Durante la ejecución de los 32 casos automatizados no se identificaron defectos funcionales.

## 9. Seguimiento de acciones correctivas

| Acción | Responsable | Estado |
| Identificar la incidencia | Zaida Mejía | Completado |
| Analizar las dependencias | Zaida Mejía | Completado |
| Instalar la dependencia compatible | Zaida Mejía | Completado |
| Verificar la instalación reproducible | Zaida Mejía | Completado |
| Ejecutar nuevamente las pruebas | Zaida Mejía | Completado |
| Verificar la integridad del almacenamiento | Zaida Mejía | Completado |
| Actualizar y cerrar la incidencia | Zaida Mejía | Completado |

## 10. Limitaciones y riesgos residuales

Aunque los 32 casos automatizados fueron aprobados, estos resultados no garantizan la ausencia absoluta de defectos.

La evaluación todavía requiere comprobar la cobertura de código, el rendimiento y los demás criterios técnicos establecidos en el plan de pruebas.

La configuración legacy-peer-deps puede omitir otras dependencias pares en