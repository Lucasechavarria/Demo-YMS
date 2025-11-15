
# Propuesta de Integración con Sistema de Gestión de Almacenes (WMS)

## 1. Resumen Ejecutivo

Este documento describe la estrategia y los puntos clave para la futura integración del Sistema de Gestión de Patios (YMS) con un Sistema de Gestión de Almacenes (WMS). El objetivo es crear un flujo de información bidireccional que optimice las operaciones desde la llegada de un camión al patio hasta el almacenamiento o despacho de la mercancía.

La integración permitirá:
- **Visibilidad Completa:** Tener una visión unificada del inventario, tanto en el patio como dentro del almacén.
- **Optimización de Recursos:** Asignar muelles de forma inteligente basándose en la ubicación de la mercancía en el almacén.
- **Reducción de Tiempos:** Minimizar los tiempos de espera y operación al sincronizar las actividades del patio y el almacén.
- **Precisión de Datos:** Asegurar la consistencia de la información entre ambos sistemas, eliminando la duplicidad y los errores manuales.

## 2. Puntos de Integración Clave

La comunicación entre el YMS y el WMS se centrará en los siguientes eventos y flujos de datos:

### 2.1. Desde WMS hacia YMS

El WMS será la fuente de verdad para la información relacionada con las órdenes de compra y venta.

- **Notificación de Cita Próxima:**
  - **Disparador:** Cuando el WMS registra una orden de compra (para descarga) o una orden de venta (para carga) que tiene una cita de transporte programada.
  - **Datos a Enviar (API YMS):**
    - ID de la orden (WMS).
    - Número de referencia del transportista.
    - Tipo de operación (carga/descarga).
    - Detalles de la mercancía (SKU, cantidad, peso, volumen).
    - Requerimientos especiales (ej. refrigeración, material peligroso).
    - Fecha y hora programada de llegada.
  - **Acción en YMS:** El YMS pre-registra el turno, asociándolo con la información del WMS.

### 2.2. Desde YMS hacia WMS

El YMS informará al WMS sobre el estado y la ubicación de los camiones en el patio.

- **Llegada de Camión al Patio (Check-in):**
  - **Disparador:** Cuando un camión llega a la portería y se registra en el YMS.
  - **Datos a Enviar (API WMS):**
    - ID del turno (YMS).
    - ID de la orden (WMS).
    - Hora real de llegada.
    - Matrícula del camión.
  - **Acción en WMS:** El WMS actualiza el estado de la orden a "En Patio" y puede iniciar la preparación de la mercancía o del personal de almacén.

- **Asignación de Camión a Muelle:**
  - **Disparador:** Cuando el YMS asigna un camión a un muelle.
  - **Datos a Enviar (API WMS):**
    - ID del turno (YMS).
    - ID del muelle asignado.
    - Hora de asignación.
  - **Acción en WMS:** El WMS recibe la notificación y puede instruir al personal de almacén para que se dirija al muelle correspondiente para iniciar la operación.

- **Inicio de Operación (Carga/Descarga):**
  - **Disparador:** El personal de almacén confirma el inicio de la operación (puede ser desde una terminal en el muelle o desde el WMS, que notifica al YMS).
  - **Datos a Enviar (API WMS/YMS):**
    - ID del turno.
    - Hora de inicio de operación.
  - **Acción:** Ambos sistemas registran el inicio para calcular los tiempos de operación.

- **Fin de Operación (Carga/Descarga):**
  - **Disparador:** El personal de almacén confirma el fin de la operación.
  - **Datos a Enviar (API WMS/YMS):**
    - ID del turno.
    - Hora de fin de operación.
    - Confirmación de mercancía cargada/descargada (posiblemente con detalles de discrepancias).
  - **Acción:** El YMS procede a liberar el muelle. El WMS actualiza el inventario.

- **Salida de Camión del Patio (Check-out):**
  - **Disparador:** Cuando el camión sale de las instalaciones.
  - **Datos a Enviar (API WMS):**
    - ID del turno (YMS).
    - Hora real de salida.
  - **Acción en WMS:** El WMS finaliza el ciclo de la orden asociada.

## 3. Lógica de Asignación Inteligente de Muelles (Fase 2 de la Integración)

Una vez que el flujo de datos básico esté establecido, se podrá implementar una lógica de asignación de muelles más avanzada.

- **Requerimiento:** El YMS necesitará acceso (vía API) a la información de la ubicación del inventario dentro del almacén (pasillos, estanterías).
- **Lógica en YMS:**
  1. Cuando un camión de **descarga** llega, el YMS consulta al WMS para saber cuál es la zona de almacenamiento designada para esa mercancía.
  2. El YMS asigna el muelle más cercano a esa zona de almacenamiento que esté disponible y sea compatible.
  3. Cuando un camión de **carga** llega, el YMS consulta al WMS para saber la ubicación de la mercancía a cargar.
  4. El YMS asigna el muelle más cercano a la ubicación de la mercancía.

## 4. Consideraciones Técnicas

- **Tecnología:** Se recomienda el uso de APIs RESTful con autenticación (ej. OAuth 2.0) para la comunicación entre sistemas.
- **Formato de Datos:** JSON será el formato estándar para el intercambio de datos.
- **Disponibilidad:** Ambos sistemas deben garantizar una alta disponibilidad de sus APIs. Se deben implementar mecanismos de reintento y manejo de errores.
- **Seguridad:** La comunicación debe realizarse a través de HTTPS. Se debe prestar atención a la protección de datos sensibles.
- **Documentación:** Las APIs de ambos sistemas deben estar bien documentadas (ej. usando OpenAPI/Swagger).

## 5. Plan de Implementación Sugerido

1. **Definición de Contratos de API:** Equipos de YMS y WMS definen y acuerdan los `endpoints`, `payloads` y respuestas de las APIs.
2. **Desarrollo de Mocks:** Crear servidores `mock` que simulen las APIs para permitir el desarrollo en paralelo.
3. **Implementación del Flujo Básico:** Desarrollar los puntos de integración descritos en la sección 2.
4. **Pruebas End-to-End:** Realizar pruebas completas en un entorno de `staging` para validar todo el flujo.
5. **Implementación de la Lógica Avanzada:** Desarrollar la asignación inteligente de muelles (sección 3).
6. **Lanzamiento y Monitoreo:** Puesta en producción y monitoreo continuo del rendimiento y la estabilidad de la integración.

## 6. Conclusión

La integración del YMS con el WMS es un paso estratégico fundamental para lograr una cadena de suministro digital y eficiente. Siguiendo esta guía, podemos asegurar una implementación robusta y escalable que aportará un valor significativo a las operaciones del patio y el almacén.
