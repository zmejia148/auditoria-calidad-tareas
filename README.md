# Auditoría de calidad y validación de un gestor de tareas

## 1. Información académica

- Universidad: Universidad Politécnica Salesiana.
- Carrera: Ingeniería de Software.
- Asignatura: Verificación y Validación de Software.
- Unidad: Unidad 4 – Normas internacionales.
- Autora: Zaida Mejía.
- Fecha: diciembre de 2026.

## 2. Descripción del proyecto

El proyecto consiste en la implementación y evaluación de un gestor de tareas desarrollado mediante JavaScript y Node.js, con persistencia de información en archivos JSON.

Su propósito es aplicar un proceso de auditoría de calidad y validación de software basado en los atributos del modelo ISO/IEC 25010 y en los principios de planificación, ejecución y documentación de pruebas de ISO/IEC/IEEE 29119.

La evaluación comprende la definición previa de requisitos y criterios de aceptación, implementación modular, diseño de casos de prueba, ejecución automatizada, análisis de cobertura, medición de rendimiento, gestión de incidencias y valoración de riesgos residuales.

## 3. Objetivo

Evaluar la calidad del gestor de tareas mediante criterios verificables, pruebas automatizadas, métricas y evidencias trazables, con la finalidad de sustentar una decisión de validación dentro del alcance académico establecido.

## 4. Funcionalidades

- Creación de tareas con identificadores únicos.
- Consulta de todas las tareas.
- Consulta individual mediante identificador.
- Actualización del estado de una tarea.
- Eliminación de tareas.
- Persistencia mediante archivos JSON.
- Validación de títulos, descripciones, estados e identificadores.
- Manejo controlado de excepciones.
- Detección de archivos JSON inválidos.
- Conservación de información ante los escenarios de error evaluados.

## 5. Reglas de negocio

| Elemento | Regla |
| Identificador | UUID generado automáticamente. |
| Título | Obligatorio, entre 1 y 100 caracteres. |
| Descripción | Opcional, máximo 500 caracteres. |
| Estado inicial | pendiente |
| Estados permitidos | pendiente, en_progreso y completada |
| Almacenamiento | Archivo JSON persistente. |

Las entradas inválidas son rechazadas mediante excepciones controladas.

## 6. Tecnologías utilizadas

| Tecnología | Versión o descripción |
| JavaScript | Módulos ES |
| Node.js | 22.21.0 |
| npm | 10.9.4 en el entorno local |
| Vitest | 5.1.1 |
| Vite | 7.3.8 |
| @vitest/coverage-v8 | 5.1.1 |
| Git | Control de versiones |
| GitHub Actions | Integración continua |
| JSON | Persistencia de información |
| Visual Studio Code | Entorno de desarrollo |

## 7. Arquitectura

El producto utiliza una arquitectura modular que separa la lógica de negocio, las validaciones y la persistencia.

```mermaid
flowchart TD
    A[Usuario o pruebas automatizadas] --> B[GestorTareas]
    B --> C[Validaciones]
    B --> D[RepositorioJSON]
    D --> E[Archivo JSON]
```

| Módulo | Responsabilidad |
| gestorTareas.js | Operaciones de creación, consulta, actualización y eliminación. |
| validaciones.js | Validación de entradas y reglas de negocio. |
| repositorioJSON.js | Inicialización, lectura y escritura del almacenamiento. |

La inyección del repositorio permite ejecutar pruebas independientes utilizando archivos temporales, sin modificar el almacenamiento original del producto.

## 8. Estructura del repositorio

```text
auditoria-calidad-tareas/
├── .github/
│   └── workflows/
│       └── pruebas.yml
├── data/
│   └── tareas.json
├── docs/
│   ├── arquitectura.md
│   ├── casos-prueba.md
│   ├── defectos.md
│   ├── matriz-calidad.md
│   ├── metricas.md
│   ├── plan-pruebas.md
│   ├── requisitos.md
│   └── riesgos.md
├── evidencias/
├── src/
│   ├── gestorTareas.js
│   ├── repositorioJSON.js
│   └── validaciones.js
├── tests/
│   ├── gestorTareas.test.js
│   ├── repositorioJSON.test.js
│   ├── validaciones.test.js
│   └── rendimiento.js
├── .gitignore
├── .npmrc
├── package.json
├── package-lock.json
├── vitest.config.js
└── README.md
```

El informe final de validación se incorporará en docs/ durante el cierre de la auditoría.

## 9. Instalación

### 9.1. Requisitos previos

Disponer de Node.js 22.21.0, npm y Git.

Verificar las versiones:

```bash
node --version
npm --version
git --version
```

### 9.2. Obtener el proyecto

Clonar el repositorio utilizando la URL disponible en GitHub y acceder al directorio auditoria-calidad-tareas.

### 9.3. Instalar dependencias

```bash
npm ci
```

El proyecto contiene versiones exactas de las dependencias, un archivo package-lock.json y una configuración npm local para facilitar la reproducibilidad.

No es necesario instalar Vitest globalmente.

## 10. Ejecución de las pruebas

### 10.1. Pruebas automatizadas

```bash
npm test
```

Para visualizar los resultados individuales:

```bash
npm test -- --reporter=verbose
```

### 10.2. Cobertura de código

```bash
npm run coverage
```

El reporte HTML se genera en:

```text
coverage/index.html
```

La configuración exige una cobertura mínima del 90 % en sentencias, ramas, funciones y líneas.

### 10.3. Prueba de rendimiento

```bash
npm run performance
```

La evaluación utiliza 100 tareas almacenadas, cinco consultas de calentamiento y 30 mediciones.

El criterio de aceptación corresponde a un tiempo promedio inferior a 100 ms.

### 10.4. Verificación de sintaxis

```bash
node --check src/gestorTareas.js
node --check src/validaciones.js
node --check src/repositorioJSON.js
```

## 11. Ejemplo de utilización

El gestor puede utilizarse directamente desde un módulo JavaScript.

```javascript
import { GestorTareas } from './src/gestorTareas.js';
import { RepositorioJSON } from './src/repositorioJSON.js';

const repositorio = new RepositorioJSON(
    './data/ejemplo-tareas.json'
);

const gestor = new GestorTareas(repositorio);

const tarea = gestor.crearTarea(
    'Estudiar normas internacionales',
    'Revisar ISO/IEC 25010'
);

console.log(tarea);

console.log(gestor.consultarTareas());

gestor.actualizarEstado(
    tarea.id,
    'completada'
);

console.log(gestor.consultarTarea(tarea.id));

gestor.eliminarTarea(tarea.id);
```

El ejemplo utiliza un archivo independiente para evitar modificaciones en el almacenamiento original.

## 12. Modelo de calidad ISO/IEC 25010

| Atributo | Evaluación realizada |
| Adecuación funcional | Operaciones básicas, reglas de negocio y validaciones. |
| Fiabilidad | Persistencia, conservación de información y manejo de errores. |
| Eficiencia de desempeño | Tiempo de consulta de 100 tareas. |
| Mantenibilidad | Arquitectura modular y cobertura de código. |

Los umbrales de aceptación fueron definidos específicamente para el alcance académico del proyecto. No representan valores obligatorios establecidos por la norma.

## 13. Resultados de la evaluación local

| Indicador | Resultado |
| Casos originales evaluados | 36 de 36 |
| Prueba complementaria | 1 de 1 |
| Total de casos aprobados | 37 de 37 |
| Pruebas automatizadas aprobadas | 33 de 33 |
| Tasa de ejecución | 100 % |
| Tasa de aprobación | 100 % |
| Cobertura de sentencias | 100 % |
| Cobertura de ramas | 100 % |
| Cobertura de funciones | 100 % |
| Cobertura de líneas | 100 % |
| Defectos críticos o altos abiertos | 0 |
| Incidencias del entorno resueltas | 1 |
| Módulos con sintaxis válida | 3 de 3 |

## 14. Resultados de rendimiento

| Indicador | Resultado local |
| Tareas almacenadas | 100 |
| Mediciones | 30 |
| Tiempo mínimo | 0,427400 ms |
| Tiempo máximo | 0,901500 ms |
| Tiempo promedio | 0,587917 ms |
| Mediana | 0,585800 ms |
| Desviación estándar | 0,110839 ms |
| Criterio de aceptación | Inferior a 100 ms |
| Resultado | Aprobado |

Los resultados corresponden al entorno local evaluado y pueden variar según el equipo y las condiciones de ejecución.

## 15. Documentación de pruebas

La documentación se encuentra organizada siguiendo principios de trazabilidad y registro de evidencias de ISO/IEC/IEEE 29119.

| Documento | Contenido |
|---|---|
| [Requisitos](docs/requisitos.md) | Requisitos funcionales, no funcionales y criterios de aceptación. |
| [Matriz de calidad](docs/matriz-calidad.md) | Relación entre requisitos, atributos, métricas, evidencias y decisiones. |
| [Arquitectura](docs/arquitectura.md) | Diseño, componentes y decisiones técnicas. |
| [Plan de pruebas](docs/plan-pruebas.md) | Estrategia, alcance, entorno y criterios de evaluación. |
| [Casos de prueba](docs/casos-prueba.md) | Escenarios diseñados y resultados obtenidos. |
| [Defectos e incidencias](docs/defectos.md) | Registro, seguimiento y resolución de incidencias. |
| [Métricas](docs/metricas.md) | Resultados cuantitativos y análisis de calidad. |
| [Riesgos](docs/riesgos.md) | Riesgos iniciales, controles y riesgos residuales. |

## 16. Evidencias

El directorio evidencias/ conserva los registros generados durante las distintas etapas de evaluación.

Se incluyen evidencias de configuración, instalación, ejecución inicial, resolución de incidencias, reejecución, cobertura, rendimiento y revisión arquitectónica.

La conservación de resultados iniciales y finales permite demostrar la evolución del proceso de evaluación sin eliminar los registros desfavorables.

## 17. Gestión de incidencias

Durante la primera ejecución de las pruebas se identificó la incidencia INC-001, relacionada con la ausencia de Vite como dependencia requerida por Vitest.

La incidencia impidió inicialmente la ejecución de las pruebas, pero no constituyó un defecto funcional confirmado del gestor.

Se resolvió mediante la instalación explícita de Vite 7.3.8, seguida de una instalación reproducible y una nueva ejecución satisfactoria.

Posteriormente se incorporó la prueba complementaria PC-01 para evaluar una rama adicional del repositorio JSON.

## 18. Integración continua

El archivo .github/workflows/pruebas.yml define un flujo de integración continua mediante GitHub Actions.

El flujo contempla:

- Preparación del entorno Node.js.
- Instalación reproducible.
- Verificación de sintaxis.
- Ejecución de pruebas automatizadas.
- Evaluación de cobertura.
- Prueba de rendimiento.
- Publicación de evidencias como artefactos.

La ejecución puede consultarse desde la pestaña Actions del repositorio.

La verificación del flujo remoto se documentará después de su primera ejecución.

## 19. Limitaciones

El producto está diseñado para un contexto académico, de acceso individual y volumen reducido de información.

No incluye interfaz gráfica, autenticación, autorización, control de concurrencia ni copias de seguridad automáticas.

La evaluación de rendimiento se limita a 100 tareas y no representa una prueba de estrés o escalabilidad.

La persistencia fue comprobada mediante nuevas instancias del gestor y del repositorio, sin una prueba independiente de reinicio completo del proceso.

El porcentaje de cobertura no garantiza la ausencia absoluta de defectos.

## 20. Estado de validación

Los resultados locales proporcionan evidencia favorable respecto al cumplimiento de los criterios de aceptación establecidos.

El dictamen definitivo se documentará en el informe final de validación, considerando los resultados, riesgos residuales, limitaciones y reproducibilidad del producto.

## 21. Referencias

- ISO/IEC 25010. Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model.
- ISO/IEC/IEEE 29119. Software and systems engineering — Software testing.
- Universidad Politécnica Salesiana. Material académico de la Unidad 4 de Verificación y Validación de Software.

## 22. Autora

Zaida Mejía.

Proyecto académico desarrollado para la asignatura de Verificación y Validación de Software de la Universidad Politécnica Salesiana.