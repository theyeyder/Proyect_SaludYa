
---

# Actividad 6 - Taller técnica de mantenimiento de software

## Información del proyecto

- **Proyecto:** SaludYa
- **Universidad:** Corporación Universitaria Iberoamericana
- **Programa:** Ingeniería de Software
- **Asignatura:** Mantenimiento de Software
- **Año:** 2026
- **Técnica seleccionada:** Reingeniería de software
- **Método de implementación:** Refactorización de código
- **Rama de trabajo:** mantenimiento/actividad6-reingenieria
- **Commit de referencia inicial:** 571bf3a

## 1. Descripción de la actividad
La presente actividad tiene como finalidad aplicar una técnica de mantenimiento de software sobre el proyecto SaludYa, un sistema web orientado a la gestión médica y administrativa de pacientes.

La técnica seleccionada es la de reingeniería de software mediante refactorización del código fuente, buscando mejorar la estructura interna del mismo y reducir la duplicidad de código, facilitando futuros procesos de mantenimiento sin alterar las funcionalidades existentes.


## 2. Objetivos

### Objetivo general

Aplicar la técnica de reingeniería de software en los módulos de admisión de pacientes y citas médicas del sistema SaludYa.

### Objetivos específicos

- Analizar la estructura del código fuente.
- Identificar bloques de código duplicados.
- Centralizar funciones y validaciones reutilizables.
- Mejorar la organización y mantenibilidad del software.
- Verificar el comportamiento mediante pruebas automatizadas.
- Documentar los cambios mediante Git y GitHub.

## 3. Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| JavaScript | Lenguaje de programación |
| Node.js v24.14.1 | Entorno de ejecución |
| npm 11.11.0 | Gestión de dependencias |
| React | Desarrollo frontend |
| Vite | Entorno de desarrollo frontend |
| Express | Desarrollo backend y API REST |
| MongoDB Atlas | Base de datos |
| Mongoose | Gestión de datos |
| JSDoc | Documentación del código |
| Node Test Runner | Pruebas automatizadas |
| Git | Control de versiones |
| GitHub | Gestión del repositorio |

## 4. Plan de ejecución

1. Verificación del estado inicial del repositorio.
2. Creación de una rama independiente de mantenimiento.
3. Generación de un respaldo del software.
4. Análisis del código fuente.
5. Identificación de código duplicado.
6. Ejecución de pruebas automatizadas iniciales.
7. Refactorización del módulo de admisión.
8. Refactorización del módulo de citas médicas.
9. Ejecución de pruebas posteriores a la intervención.
10. Comparación de resultados.
11. Documentación y registro de cambios.

## 5. Respaldo del software

Antes de realizar las modificaciones se generó un respaldo local mediante la herramienta Robocopy de Windows.

| Indicador | Resultado |
|---|---:|
| Archivos copiados | 524 |
| Directorios copiados | 254 |
| Tamaño del respaldo | 36,12 MB |
| Errores | 0 |

El respaldo incluye el código fuente y el historial local de Git, excluyendo las carpetas node_modules. No incluye un respaldo de la base de datos remota de MongoDB Atlas.

## 6. Refactorización del módulo de admisión

### Problema identificado

El archivo paciente.controller.js contenía bloques de código repetidos en las funciones de creación y actualización de pacientes.

Las principales duplicidades correspondían a:

- Validación de siete campos obligatorios.
- Invocaciones para el cálculo de edad.
- Limpieza del detalle de alergias.
- Preparación de los datos del paciente.

### Solución implementada

Se creó el archivo paciente.utils.js con las siguientes funciones reutilizables:

- validarCamposObligatorios()
- calcularEdad()
- prepararDatosPaciente()

Posteriormente, se modificó paciente.controller.js para utilizar las nuevas funciones.

### Beneficios obtenidos

- Reducción de código duplicado.
- Separación de responsabilidades.
- Reutilización de funciones.
- Mayor legibilidad del código.
- Facilidad para realizar futuros mantenimientos.

## 7. Refactorización del módulo de citas médicas

### Problema identificado

El archivo cita.service.js contenía tres bloques similares de consulta mediante Cita.findOne() para verificar conflictos de disponibilidad al crear, editar y reprogramar citas médicas.

### Solución implementada

Se implementó la función reutilizable buscarConflictoCita(), encargada de centralizar la búsqueda de conflictos mediante los siguientes criterios:

- Fecha de la cita.
- Hora de la cita.
- Identificador del médico.
- Exclusión de citas canceladas.
- Exclusión de la cita actual cuando corresponde.

### Beneficios obtenidos

- Centralización de la lógica de disponibilidad.
- Reducción de bloques de consulta duplicados.
- Mayor consistencia de las validaciones.
- Facilidad de mantenimiento.
- Conservación de las operaciones originales del servicio.

## 8. Archivos modificados y creados

| Archivo | Tipo de cambio |
|---|---|
| backend/modules/admision/paciente.controller.js | Modificado |
| backend/modules/admision/paciente.utils.js | Creado |
| backend/modules/citas/cita.service.js | Modificado |
| backend/test/reingenieria.test.cjs | Creado |
| README.md | Actualizado |

## 9. Estructura de los archivos intervenidos

```text
Proyect_SaludYa/
├── backend/
│   ├── modules/
│   │   ├── admision/
│   │   │   ├── paciente.controller.js
│   │   │   └── paciente.utils.js
│   │   └── citas/
│   │       └── cita.service.js
│   └── test/
│       └── reingenieria.test.cjs
├── frontend/
└── README.md
```

## 10. Pruebas automatizadas

Se implementaron doce pruebas automatizadas utilizando el módulo node:test y node:assert/strict, incorporados en Node.js.

Las pruebas utilizan dependencias simuladas y datos ficticios, evitando modificaciones sobre la base de datos real.

### Ejecutar las pruebas

Desde la raíz del proyecto:

```bash
node --test --test-reporter=spec backend/test/reingenieria.test.cjs
```

### Casos de prueba

| ID | Caso de prueba | Antes | Después |
|---|---|---|---|
| P01 | Registrar paciente correctamente | Aprobada | Aprobada |
| P02 | Rechazar campos obligatorios vacíos | Aprobada | Aprobada |
| P03 | Rechazar paciente duplicado | Aprobada | Aprobada |
| P04 | Actualizar paciente correctamente | Aprobada | Aprobada |
| P05 | Calcular edad del paciente | Aprobada | Aprobada |
| P06 | Limpiar detalle de alergias | Aprobada | Aprobada |
| P07 | Crear cita disponible | Aprobada | Aprobada |
| P08 | Rechazar cita en horario ocupado | Aprobada | Aprobada |
| P09 | Editar cita médica | Aprobada | Aprobada |
| P10 | Reprogramar cita médica | Aprobada | Aprobada |
| P11 | Rechazar reprogramación ocupada | Aprobada | Aprobada |
| P12 | Excluir citas canceladas del filtro | Aprobada | Aprobada |

### Resultados generales

| Indicador | Antes | Después |
|---|---:|---:|
| Pruebas ejecutadas | 12 | 12 |
| Pruebas aprobadas | 12 | 12 |
| Pruebas fallidas | 0 | 0 |
| Porcentaje de aprobación | 100 % | 100 % |

## 11. Comparación de resultados

| Indicador | Antes | Después | Reducción |
|---|---:|---:|---:|
| Bloques de validación obligatoria | 2 | 1 | 50 % |
| Bloques de limpieza de alergias | 2 | 1 | 50 % |
| Bloques de consulta de citas | 3 | 1 | 66,67 % |
| Total de bloques analizados | 7 | 3 | 57,14 % |

La reducción del 57,14 % corresponde exclusivamente a los bloques de código analizados y no al tamaño total del software.

Asimismo, la reducción de bloques Cita.findOne() representa una mejora estructural del código y no una disminución comprobada de consultas ejecutadas en MongoDB.

## 12. Control de versiones

Para el desarrollo de la actividad se creó una rama independiente denominada:

```text
mantenimiento/actividad6-reingenieria
```

Esta estrategia permite implementar las modificaciones sin intervenir directamente la rama principal main.

Repositorio:

https://github.com/theyeyder/Proyect_SaludYa



# 13. URLs del proyecto

## Frontend

```txt
https://proyect-saludya.onrender.com
```

## Backend

```txt
https://proyect-saludya-backend.onrender.com
```

---

## Actualización general de mantenimiento

- Se centraliza el origen de la API en `frontend/src/api/config.js` para los módulos conectados al backend, manteniendo Render por defecto. Para desarrollo local, configurar `VITE_API_BASE_URL=http://localhost:4000` en `frontend/.env` y reiniciar Vite.
- Se recupera la sesión local de forma tolerante a JSON inválido en Inicio, Header, Sidebar y ProtectedRoute.
- Se centraliza el reenvío de errores no capturados de los controladores de Express 4 en las rutas de los doce grupos de API, sin modificar las operaciones de negocio.
- Se validan los tipos de las credenciales antes de consultar usuarios y se muestra el mensaje de login devuelto por el backend.
- Se amplía `.gitignore` para archivos sensibles y locales. La exclusión no retira archivos ya versionados.

### Criterios de aceptación y verificación

1. Los módulos conservan sus rutas y el backend predeterminado; el origen puede configurarse localmente.
2. Las excepciones de controladores llegan al middleware de errores.
3. El login rechaza credenciales no textuales antes de consultar datos.
4. Una sesión local inválida no bloquea la interfaz.
5. Las 12 pruebas de reingeniería y las 9 pruebas adicionales deben aprobarse.

```bash
node --test backend/test/*.test.cjs
node --test frontend/test/actualizacion-general.test.js
```

En PowerShell se pueden indicar explícitamente ambos archivos de pruebas del backend. Para validar la compilación, ejecutar `npm run build` desde `frontend` con sus dependencias instaladas.

### Alcance y limitaciones

Mantenimiento perfectivo y preventivo transversal: configuración, manejo de errores y robustez. No implica nuevas funcionalidades clínicas en cada módulo ni una auditoría de seguridad completa. Pendiente migrar contraseñas a hashes, exigir un secreto JWT seguro y aplicar autorización en el servidor antes de un despliegue con datos reales. No se modifican datos ni esquemas de MongoDB. Las pruebas aisladas no sustituyen pruebas de integración.
