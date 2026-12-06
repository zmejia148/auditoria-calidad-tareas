# Auditoría de calidad de un gestor de tareas

![Integración continua](https://github.com/zmejia148/auditoria-calidad-tareas/actions/workflows/pruebas.yml/badge.svg)

## 1. Información académica

| Elemento | Descripción |
| Universidad | Universidad Politécnica Salesiana |
| Carrera | Ingeniería de Software |
| Asignatura | Verificación y Validación de Software |
| Unidad | Unidad 4 - Normas internacionales |
| Estudiante | Zaida Mejía |
| Proyecto | Auditoría de calidad y validación de un producto de software |
| Versión | 1.0.0 |
| Año | 2026 |
| Dictamen | ACEPTABLE dentro del alcance académico |

## 2. Descripción del proyecto

El proyecto consiste en el desarrollo y evaluación de un gestor de tareas implementado en JavaScript mediante Node.js, con almacenamiento persistente en archivos JSON.

Su finalidad es aplicar conceptos de verificación y validación de software mediante requisitos verificables, atributos de calidad, pruebas automatizadas, métricas, análisis de riesgos y evidencias trazables.

La evaluación utiliza como referencia el modelo de calidad ISO/IEC 25010 y los principios de la familia de normas ISO/IEC/IEEE 29119.

## 3. Objetivo

Evaluar la calidad del gestor de tareas y determinar si cumple los criterios de aceptación establecidos antes de la ejecución de las pruebas, mediante evidencias objetivas que permitan emitir un dictamen sustentado.

## 4. Funcionalidades

- Crear tareas con identificadores únicos.
- Consultar todas las tareas.
- Consultar una tarea mediante su identificador.
- Actualizar el estado de una tarea.
- Eliminar tareas existentes.
- Validar datos de entrada.
- Almacenar información en archivos JSON.
- Recuperar información entre procesos independientes.
- Gestionar excepciones de manera controlada.
- Detectar archivos JSON inválidos.

## 5. Reglas de negocio

- El título es obligatorio y debe contener entre 1 y 100 caracteres.
- La descripción es opcional y admite hasta 500 caracteres.
- Los identificadores se generan automáticamente mediante UUID.
- El estado inicial de una tarea es pendiente.
- Los estados permitidos son pendiente, en_progreso y completada.
- Las operaciones sobre identificadores inexistentes generan una excepción.
- Las entradas inválidas no deben modificar la información almacenada.
- Un archivo JSON dañado debe generar un error controlado.
- La información debe conservarse después de finalizar normalmente el proceso de ejecución.

## 6. Tecnologías utilizadas

| Tecnología | Versión o descripción |
| JavaScript | ECMAScript Modules |
| Node.js | 22.21.0 |
| npm | Gestor de dependencias |
| Vitest | 5.1.1 |
| @vitest/coverage-v8 | 5.1.1 |
| Vite | 7.3.8 |
| JSON | Almacenamiento persistente |
| Git | Control de versiones |
| GitHub | Repositorio remoto |
| GitHub Actions | Integración continua |
| Visual Studio Code | Entorno de desarrollo |

## 7. Arquitectura

El producto utiliza una arquitectura modular con separación de responsabilidades.

| Componente | Responsabilidad |
| gestorTareas.js | Lógica de negocio y operaciones del gestor |
| validaciones.js | Validación de entradas y reglas de negocio |
| repositorioJSON.js | Lectura, escritura y persistencia de información |

La separación de responsabilidades facilita el mantenimiento, la evaluación independiente de componentes y la identificación de defectos.

El repositorio utiliza archivos temporales antes de reemplazar el archivo persistente, con el objetivo de reducir el riesgo de pérdida de información ante errores de escritura.

La arquitectura se encuentra documentada en [docs/arquitectura.md](docs/arquitectura.md).

## 8. Estructura del repositorio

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
    │   ├── informe-validacion.md
    │   ├── integracion-continua.md
    │   ├── matriz-calidad.md
    │   ├── metricas.md
    │   ├── plan-pruebas.md
    │   ├── requisitos.md
    │   └── riesgos.md
    ├── evidencias/
    │   ├── ci/
    │   └── persistencia-procesos.txt
    ├── src/
    │   ├── gestorTareas.js
    │   ├── repositorioJSON.js
    │   └── validaciones.js
    ├── tests/
    │   ├── gestorTareas.test.js
    │   ├── repositorioJSON.test.js
    │   ├── validaciones.test.js
    │   ├── rendimiento.js
    │   └── persistencia-procesos.js
    ├── .gitignore
    ├── .npmrc
    ├── package.json
    ├── package-lock.json
    ├── vitest.config.js
    └── README.md

La carpeta evidencias contiene adicionalmente los registros históricos de instalación, ejecución, cobertura, rendimiento y revisión arquitectónica.

## 9. Instalación

### 9.1. Requisitos previos

- Node.js 22.21.0.
- npm.
- Git.
- Terminal compatible con los comandos de Node.js.

### 9.2. Clonar el repositorio

    git clone https://github.com/zmejia148/auditoria-calidad-tareas.git
    cd auditoria-calidad-tareas

### 9.3. Instalar dependencias

    npm ci

La instalación utiliza las versiones registradas en package-lock.json y la configuración del archivo .npmrc.

### 9.4. Verificar las versiones instaladas

    node --version
    npm --version
    npm list --depth=0

## 10. Ejecución de pruebas

### 10.1. Pruebas automatizadas

    npm test

### 10.2. Resultados detallados

    npm test -- --reporter=verbose --no-color

### 10.3. Cobertura de código

    npm run coverage

El reporte HTML se genera en coverage/index.html.

### 10.4. Prueba de rendimiento

    npm run performance

La prueba realiza 30 mediciones de consulta sobre 100 tareas almacenadas, después de cinco consultas de calentamiento.

### 10.5. Prueba de persistencia entre procesos

    npm run persistence

La prueba inicia dos procesos independientes de Node.js para comprobar la conservación de información después de finalizar normalmente el primer proceso.

Los scripts de rendimiento y persistencia utilizan directorios temporales y no modifican el archivo original data/tareas.json.

## 11. Ejemplo de utilización

El producto se encuentra implementado como módulos reutilizables de JavaScript. No incluye una interfaz gráfica.

Desde la raíz del proyecto se puede crear un archivo ejemplo.js con el siguiente contenido:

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

    console.log('Tarea creada:', tarea);

    gestor.actualizarEstado(
        tarea.id,
        'completada'
    );

    console.log(
        'Tareas almacenadas:',
        gestor.consultarTareas()
    );

Para ejecutar el ejemplo:

    node ejemplo.js

El ejemplo utiliza un archivo JSON diferente al almacenamiento original del proyecto.

## 12. Evaluación mediante ISO/IEC 25010

| Característica | Evaluación |
| Adecuación funcional | Operaciones funcionales, validaciones y casos límite |
| Fiabilidad | Persistencia, manejo de errores e integridad de información |
| Eficiencia de desempeño | Tiempo promedio de consulta |
| Mantenibilidad | Arquitectura modular y cobertura de código |

Los atributos se relacionan con requisitos, criterios de aceptación, métodos de prueba y evidencias mediante una matriz de calidad.

## 13. Criterios de aceptación

| Criterio | Umbral |
| Operaciones básicas evaluadas | 100 % |
| Ejecución de casos planificados | 100 % |
| Tasa de aprobación | Mínimo 90 % |
| Casos funcionales obligatorios | 100 % aprobados |
| Defectos críticos y altos abiertos | 0 |
| Cobertura de sentencias | Mínimo 90 % |
| Cobertura de ramas | Mínimo 90 % |
| Cobertura de funciones | Mínimo 90 % |
| Cobertura de líneas | Mínimo 90 % |
| Rendimiento promedio | Inferior a 100 ms |
| Persistencia | Conservación de información |
| Arquitectura | Tres módulos diferenciados |
| Reproducibilidad | Instalación y pruebas satisfactorias |

Los umbrales fueron establecidos específicamente para la actividad académica y no representan valores obligatorios impuestos por las normas internacionales.

## 14. Resultados consolidados

| Indicador | Resultado |
| Casos originales | 36 |
| Casos complementarios | 2 |
| Casos evaluados | 38 |
| Casos aprobados | 38 |
| Tasa de ejecución | 100 % |
| Tasa de aprobación | 100 % |
| Pruebas automatizadas con Vitest | 33/33 |
| Comprobaciones técnicas adicionales | 5/5 |
| Cobertura de sentencias | 100 % |
| Cobertura de ramas | 100 % |
| Cobertura de funciones | 100 % |
| Cobertura de líneas | 100 % |
| Incidencias corregidas | 1 |
| Incidencias abiertas registradas | 0 |
| Defectos críticos abiertos registrados | 0 |
| Defectos altos abiertos registrados | 0 |

Las reejecuciones realizadas durante la integración continua no se contabilizan como nuevos casos de evaluación.

## 15. Resultados de rendimiento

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

Ambos entornos cumplen el criterio de aceptación inferior a 100 ms.

Las diferencias observadas deben interpretarse considerando las características técnicas de cada entorno.

## 16. Persistencia entre procesos independientes

La prueba complementaria PC-02 verificó la conservación de una tarea después de finalizar completamente un proceso de Node.js e iniciar otro.

| Indicador | Resultado |
| Procesos ejecutados | 2 |
| Tareas creadas | 1 |
| Tareas recuperadas | 1 |
| Identificador | Conservado |
| Título | Conservado |
| Descripción | Conservada |
| Estado | Conservado |
| Datos originales | Sin cambios |
| Código de salida | 0 |
| Resultado | APROBADO |

Evidencia: [persistencia-procesos.txt](evidencias/persistencia-procesos.txt).

## 17. Documentación de la auditoría

| Documento | Descripción |
|---|---|
| [Requisitos](docs/requisitos.md) | Requisitos funcionales y no funcionales |
| [Matriz de calidad](docs/matriz-calidad.md) | Trazabilidad de requisitos y atributos |
| [Riesgos](docs/riesgos.md) | Identificación y tratamiento de riesgos |
| [Arquitectura](docs/arquitectura.md) | Diseño y separación de responsabilidades |
| [Plan de pruebas](docs/plan-pruebas.md) | Estrategia y criterios de evaluación |
| [Casos de prueba](docs/casos-prueba.md) | Escenarios, resultados y evidencias |
| [Defectos](docs/defectos.md) | Registro y seguimiento de incidencias |
| [Métricas](docs/metricas.md) | Indicadores cuantitativos de calidad |
| [Integración continua](docs/integracion-continua.md) | Evaluación automatizada remota |
| [Informe de validación](docs/informe-validacion.md) | Dictamen y recomendaciones finales |

## 18. Evidencias

Las evidencias se encuentran disponibles en la carpeta [evidencias](evidencias/).

Incluyen:

- Configuración e instalación del entorno.
- Primera ejecución de pruebas.
- Reejecución posterior a la corrección de dependencias.
- Resultados finales de pruebas.
- Reportes iniciales y finales de cobertura.
- Evaluación de rendimiento.
- Revisión arquitectónica.
- Registros de integración continua.
- Comprobación de persistencia entre procesos independientes.

## 19. Gestión de incidencias

Durante la primera ejecución se identificó la incidencia INC-001, relacionada con la ausencia de la dependencia Vite.

La incidencia impidió iniciar las pruebas automatizadas y fue clasificada con severidad alta.

Se corrigió mediante la instalación de una versión compatible de Vite y la actualización de los archivos de dependencias.

Posteriormente, se verificó la instalación reproducible y la ejecución satisfactoria de las pruebas.

Estado de la incidencia: cerrada.

No se registraron defectos críticos ni altos abiertos al finalizar la evaluación local.

## 20. Integración continua

El proyecto incorpora un flujo de GitHub Actions definido en:

[.github/workflows/pruebas.yml](.github/workflows/pruebas.yml)

El flujo contempla:

- Configuración del entorno.
- Instalación reproducible.
- Verificación de sintaxis.
- Ejecución de pruebas automatizadas.
- Evaluación de cobertura.
- Evaluación de rendimiento.
- Verificación de persistencia entre procesos.
- Publicación de evidencias.

La primera ejecución, correspondiente al commit cfa8f4b, finalizó satisfactoriamente en 18 segundos.

Se aprobaron las 33 pruebas automatizadas y se obtuvo el 100 % de cobertura en los cuatro indicadores.

La comprobación PC-02 fue incorporada posteriormente al flujo y su ejecución remota queda pendiente de confirmación.

La primera ejecución presentó una advertencia no bloqueante cuyo contenido completo queda pendiente de revisión.

Historial de ejecuciones:

https://github.com/zmejia148/auditoria-calidad-tareas/actions

## 21. Limitaciones y riesgos residuales

- El producto está diseñado para escenarios de uso individual.
- No incluye una interfaz gráfica.
- No incorpora autenticación ni autorización.
- No se evaluó acceso concurrente.
- El rendimiento se evaluó con 100 tareas.
- No existen copias de seguridad automáticas.
- No se comprobaron fallos físicos del almacenamiento.
- La persistencia entre procesos se verificó mediante una finalización normal.
- No se evaluaron interrupciones abruptas.
- La validación de archivos JSON no comprende un esquema completo de todos los registros almacenados.
- La cobertura del 100 % no garantiza la ausencia absoluta de defectos.
- La evaluación fue realizada como actividad académica individual.

## 22. Dictamen final

**ACEPTABLE.**

El gestor de tareas cumple los criterios de aceptación definidos para el alcance académico de la auditoría.

Los resultados consolidados registran 38 casos aprobados, 33 pruebas automatizadas satisfactorias, cobertura del 100 %, rendimiento inferior al umbral establecido y persistencia verificada entre procesos independientes.

La decisión se sustenta en los requisitos, métricas, registros de ejecución, análisis de riesgos y evidencias disponibles.

El dictamen no constituye una certificación formal de conformidad con las normas internacionales ni una autorización para utilizar el producto en entornos productivos de alta criticidad.

## 23. Mejoras futuras

1. Incorporar respaldos automáticos, validación integral de registros y mecanismos avanzados de recuperación.
2. Ampliar las pruebas de rendimiento, escalabilidad y concurrencia.
3. Fortalecer el mantenimiento preventivo, análisis estático y actualización de dependencias.

## 24. Referencias

- ISO/IEC 25010:2023. Product quality model.
- ISO/IEC/IEEE 29119-1:2022. General concepts.
- ISO/IEC/IEEE 29119-2:2021. Test processes.
- ISO/IEC/IEEE 29119-3:2021. Test documentation.
- ISO/IEC/IEEE 29119-4:2021. Test techniques.
- Universidad Politécnica Salesiana. Material académico de Verificación y Validación de Software, Unidad 4.
- Vitest: https://vitest.dev/
- Node.js: https://nodejs.org/
- GitHub Actions: https://docs.github.com/actions

## 25. Autora

**Zaida Mejía**

Universidad Politécnica Salesiana.

Ingeniería de Software.

Verificación y Validación de Software — Unidad 4.

2026.