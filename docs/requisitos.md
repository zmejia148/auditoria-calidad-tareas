# Requisitos del sistema de gestión de tareas

## 1. Contexto del proyecto

El proyecto consiste en el desarrollo y evaluación de un sistema de gestión de tareas mediante JavaScript y Node.js, aplicando criterios de calidad basados en ISO/IEC 25010 y procesos de documentación de pruebas orientados por ISO/IEC/IEEE 29119.

El sistema permitirá organizar actividades académicas y personales mediante operaciones de creación, consulta, actualización de estado y eliminación de tareas, utilizando un archivo JSON como mecanismo de persistencia.

## 2. Objetivo general

Desarrollar y evaluar un sistema de gestión de tareas mediante la aplicación de estándares internacionales de calidad, verificación y validación de software, estableciendo requisitos medibles, criterios de aceptación, pruebas reproducibles e indicadores que permitan determinar el nivel de cumplimiento del producto y emitir un dictamen de validación sustentado en evidencias objetivas.

## 3. Usuarios del sistema

- Estudiantes universitarios que necesitan organizar actividades académicas, proyectos y fechas de entrega.
- Usuarios particulares que requieren administrar sus actividades cotidianas.
- Desarrolladores responsables del mantenimiento y evolución del sistema.
- Evaluadores encargados de verificar el cumplimiento de los requisitos y criterios de calidad.

## 4. Alcance

El sistema incluirá la creación, consulta, actualización de estado y eliminación de tareas, validación de entradas, generación de identificadores únicos, almacenamiento persistente en JSON y manejo controlado de errores.

No se contempla autenticación de usuarios, conexión a bases de datos externas, sincronización en la nube, acceso concurrente ni una interfaz gráfica.

## 5. Requisitos funcionales

| ID | Requisito | Criterio de aceptación |
| RF-01 | Crear tareas. | Registrar una tarea con identificador único, título válido, descripción y estado inicial pendiente. |
| RF-02 | Consultar tareas. | Recuperar todas las tareas almacenadas y consultar una tarea mediante su identificador. |
| RF-03 | Actualizar estado. | Permitir los estados pendiente, en_progreso y completada. |
| RF-04 | Eliminar tareas. | Eliminar una tarea existente mediante su identificador. |
| RF-05 | Validar entradas. | Rechazar títulos vacíos, tipos de datos incorrectos, estados inválidos e identificadores inexistentes. |
| RF-06 | Persistir información. | Conservar las tareas después de cerrar y volver a iniciar el gestor. |
| RF-07 | Gestionar errores. | Generar mensajes comprensibles ante operaciones inválidas o problemas de almacenamiento. |
| RF-08 | Recuperar el almacenamiento. | Inicializar un archivo JSON vacío cuando no exista el archivo de almacenamiento, sin sobrescribir archivos existentes con contenido inválido. |

## 6. Requisitos no funcionales

| ID | Requisito | Criterio de aceptación |
| RNF-01 | Adecuación funcional. | El 100 % de las operaciones básicas debe estar cubierto por pruebas y aprobar sus casos funcionales obligatorios. |
| RNF-02 | Fiabilidad. | La información debe conservarse después de reiniciar el gestor y los errores controlados no deben alterar los datos válidos existentes. |
| RNF-03 | Eficiencia de desempeño. | El tiempo promedio de consulta de 100 tareas almacenadas debe ser inferior a 100 ms, medido mediante 30 repeticiones en el ambiente local documentado. |
| RNF-04 | Mantenibilidad. | El sistema debe separar la lógica de negocio, las validaciones y la persistencia en módulos independientes. |
| RNF-05 | Cobertura de código. | Alcanzar como mínimo el 90 % de cobertura en líneas, sentencias, funciones y ramas. |
| RNF-06 | Reproducibilidad. | Permitir la instalación de dependencias y ejecución de pruebas mediante npm ci y npm test. |

## 7. Reglas de negocio

- Cada tarea tendrá un identificador único generado automáticamente.
- El título será obligatorio y tendrá entre 1 y 100 caracteres después de eliminar espacios iniciales y finales.
- La descripción será opcional, de tipo texto y tendrá un máximo de 500 caracteres.
- Toda tarea nueva tendrá el estado pendiente.
- Los estados permitidos serán pendiente, en_progreso y completada.
- No se permitirá actualizar o eliminar tareas inexistentes.
- Las operaciones rechazadas no deberán modificar la información almacenada.
- Si el archivo JSON no existe, el sistema deberá inicializar un almacenamiento vacío.
- Si el archivo JSON está dañado, el sistema deberá informar el error sin sobrescribir su contenido.

## 8. Criterios generales de aceptación

- Ejecutar el 100 % de los casos de prueba planificados.
- Obtener un porcentaje de aprobación general igual o superior al 90 %.
- Aprobar el 100 % de los casos asociados a operaciones funcionales obligatorias.
- Mantener cero defectos críticos y altos abiertos.
- Alcanzar al menos el 90 % de cobertura de código en las cuatro métricas seleccionadas.
- Cumplir el criterio de eficiencia de desempeño.
- Aprobar las pruebas de persistencia y recuperación.
- Mantener trazabilidad entre requisitos, casos de prueba, resultados y evidencias.

Los umbrales establecidos corresponden a criterios de aceptación definidos para este laboratorio y no representan valores obligatorios impuestos por las normas ISO/IEC 25010 o ISO/IEC/IEEE 29119.

## 9. Base conceptual

- ISO/IEC 25010: modelo de calidad del producto de software.
- ISO/IEC/IEEE 29119: procesos y documentación de pruebas de software.
- Guía didáctica de Verificación y Validación de Software, Unidad 4.