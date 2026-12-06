# Diseño y arquitectura del gestor de tareas

## 1. Diseño arquitectónico

El sistema utiliza una arquitectura modular basada en la separación de responsabilidades, con el propósito de facilitar el mantenimiento, la comprensión del código, la ejecución de pruebas y la identificación de defectos.

La implementación se realiza mediante JavaScript, utilizando Node.js como entorno de ejecución y archivos JSON como mecanismo de persistencia.

## 2. Componentes del sistema

| Componente | Responsabilidad |
|---|---|
| gestorTareas.js | Implementar la lógica de negocio y las operaciones de creación, consulta, actualización y eliminación. |
| validaciones.js | Centralizar las reglas de validación de entradas y estados permitidos. |
| repositorioJSON.js | Gestionar la inicialización, lectura y escritura del almacenamiento persistente. |
| tareas.json | Almacenar la información de las tareas. |

## 3. Diagrama de arquitectura

```mermaid
flowchart TD
    A[Usuario o pruebas automatizadas] --> B[Gestor de tareas]
    B --> C[Módulo de validaciones]
    B --> D[Repositorio JSON]
    D --> E[Archivo tareas.json]
```

## 4. Modelo de datos

Cada tarea contiene los siguientes atributos:

| Atributo | Tipo | Descripción |
|---|---|---|
| id | String | Identificador generado mediante UUID. |
| titulo | String | Nombre obligatorio de 1 a 100 caracteres. |
| descripcion | String | Información complementaria de hasta 500 caracteres. |
| estado | String | Pendiente, en progreso o completada. |

Los valores internos permitidos para el estado son pendiente, en_progreso y completada.

## 5. Decisiones de diseño

- Separar la lógica de negocio de las operaciones de almacenamiento.
- Centralizar las validaciones para reducir duplicaciones.
- Utilizar identificadores UUID generados automáticamente.
- Encapsular el repositorio mediante un atributo privado.
- Permitir la inyección del repositorio para facilitar las pruebas independientes.
- Implementar el guardado mediante archivos temporales para reducir el riesgo de escrituras incompletas.
- Detectar errores de lectura y contenido JSON inválido sin sobrescribir automáticamente la información existente durante las operaciones del gestor.
- Utilizar excepciones con mensajes comprensibles.

## 6. Relación con ISO/IEC 25010

### Adecuación funcional

El sistema implementa las operaciones necesarias para gestionar tareas, considerando las reglas de negocio y los requisitos funcionales establecidos previamente.

### Fiabilidad

Se incorpora un mecanismo de persistencia mediante archivos JSON, validación de entradas y manejo de excepciones para reducir el riesgo de pérdida o alteración incorrecta de la información.

### Eficiencia de desempeño

El sistema utiliza operaciones de lectura y escritura adecuadas para un volumen reducido de información. Su comportamiento temporal será evaluado mediante pruebas de rendimiento bajo condiciones controladas.

### Mantenibilidad

La separación de responsabilidades, la encapsulación y la modularidad facilitan el análisis, modificación y evaluación independiente de los componentes.

El cumplimiento de estas características deberá comprobarse mediante las evidencias obtenidas durante la evaluación del producto.

## 7. Limitaciones del diseño

El almacenamiento JSON resulta adecuado para un sistema académico de alcance reducido y acceso individual. Sin embargo, presenta limitaciones frente al acceso concurrente, grandes volúmenes de información y necesidades avanzadas de recuperación.

El sistema no incluye autenticación, control de acceso, copias de seguridad automáticas ni una interfaz gráfica.

La validación del almacenamiento comprueba la sintaxis JSON y su estructura general como arreglo, pero no realiza una validación exhaustiva de todos los registros almacenados.

Estas limitaciones serán consideradas durante el análisis de riesgos residuales y la emisión del dictamen final.

## 8. Reflexión crítica

La selección de una arquitectura modular permite establecer una relación directa entre las decisiones de diseño y los atributos de calidad evaluados. La separación de responsabilidades facilita la identificación de defectos y permite realizar modificaciones en componentes específicos sin afectar innecesariamente otras funcionalidades.

No obstante, una arquitectura organizada no garantiza por sí sola la calidad del producto. Es necesario comprobar su comportamiento mediante pruebas funcionales, escenarios negativos, recuperación, análisis de cobertura y mediciones de desempeño.

La utilización de JSON representa una decisión proporcional al alcance del proyecto, aunque sería necesario considerar alternativas de almacenamiento más robustas si el sistema evolucionara hacia un entorno de producción con múltiples usuarios.

La evaluación posterior permitirá determinar si las decisiones arquitectónicas contribuyen efectivamente al cumplimiento de los requisitos y criterios de aceptación definidos en la Fase A.
