# Sprints

Este documento está en borrador. Lo escribimos el 20 de diciembre de 2026 con lo que ya está construido a partir del prototipo de Figma Make. Todavía no probamos la app en celular ni en computador, así que no hay resultados de pruebas aquí. Lo que falta está marcado como pendiente.

El backlog completo (H1 a H12) y el plan de los cuatro sprints están en [taller-agil.docx](taller-agil.docx). Las fechas de abajo son las que planeamos en ese taller, no fechas de cierre reales.

## Sprint 1 (planeado del 7 al 13 de dic)

Objetivo planeado: que paciente y cuidador queden vinculados y vean la confirmación de una toma en tiempo real.

| Historia | Qué hay hoy en la app | Estado |
|---|---|---|
| H1. Panel "Mi día" con la tarea prioritaria en letra grande | Se muestra solo la próxima toma, con nombre, hora y dosis grandes. Todavía no están las secciones "Más tarde" y "Mañana". | Parcial |
| H2. Confirmar la toma con un solo toque | El botón verde grande marca la toma, guarda la hora real de confirmación y muestra un aviso en pantalla. | Hecha, falta probarla |
| H3. El cuidador ve la confirmación al instante | Marcos ve el cambio, el contador y un aviso "Elena confirmó X a las HH:MM". Funciona entre pestañas del mismo navegador. | Hecha en demo, falta probarla en dos dispositivos |
| H4. Vincularse escaneando un QR | Pantalla de escaneo con botón "Escanear QR de Marcos" que simula la lectura. Marcos puede desvincularse desde su menú para repetir el flujo. | Simulada (no lee la cámara) |

Qué quedó pendiente de este sprint: las secciones "Más tarde" y "Mañana" de H1, y que la vinculación sea real entre dos dispositivos. Con `localStorage` no hay forma de comunicar dos teléfonos distintos; haría falta un backend, que no está en nuestro alcance por ahora.

## Adelantos del sprint 2 y 3

Al copiar el prototipo ya quedaron algunas cosas de historias posteriores. Las anotamos para no contarlas dos veces:

- H5 (QR de la receta): el botón existe y abre el plan y la receta de demostración. No lee ningún QR real ni muestra la pantalla de revisar antes de guardar.
- H9 (contador de tomas): el panel del cuidador muestra "0/2 tomas" y "2 de 2".
- Gestión de medicación y de citas por el cuidador: están en el prototipo de Figma, aunque no tienen historia propia en el backlog.

Sin hacer todavía: H6 (recordatorio), H7 (botón "Me equivoqué"), H8 (vincular y desvincular desde Ajustes de la paciente), H10, H11 y H12.

## Diferencias entre Figma Make y la aplicación

Comparamos contra las 10 capturas guardadas en [figma/](figma/). La columna "Pendiente" son cosas que todavía no verificamos nosotros.

| Qué | Figma | App | Razón o pendiente |
|---|---|---|---|
| Saludo | "Buenos días" fijo | Cambia a "Buenas tardes" o "Buenas noches" según la hora | Con el texto fijo quedaba raro a las 4 de la tarde. |
| Hora en el aviso de toma | "a las 20:30" (la hora programada) | La hora real en que se tocó el botón | La historia H2 pide la hora de la confirmación. Pendiente: confirmar con el equipo cuál preferimos. |
| Fecha de la cita | "21 dic" fija | El día siguiente a la primera carga | La cita ya habría pasado y el panel mostraría "Sin citas próximas". |
| Celular | No hay versión | Un teléfono a la vez con pestañas Paciente / Cuidador, sin marco de teléfono | Dos teléfonos lado a lado no caben en una pantalla de celular. |
| Tipografías | Las de Figma Make | DM Sans y Manrope desde Google Fonts | Elegimos las más parecidas a ojo. Pendiente: revisar cuál usa realmente Figma Make. |
| Escáner QR | Imagen estática | Animación de escaneo y confirmación, sin cámara | Pedir permiso de cámara no aporta a la demo. |
| Llamada | Dos pantallas fijas | Flujo completo: llamando, contestar, rechazar, colgar, llamada perdida a los 30 s | Se necesitaba para que el botón de Elena hiciera algo. |
| Menú de Marcos | Botón de menú sin contenido | Abre "Desvincular" y "Reiniciar demo" | Para poder repetir las pruebas sin borrar el almacenamiento a mano. |

## Pendiente antes de cerrar el sprint

- Probar el flujo completo en un celular y en un computador (pendiente de hacer).
- Agregar capturas de la app final a `docs/`.
- Completar la tabla de diferencias con lo que encontremos al comparar pantalla por pantalla.
- Decidir qué historias pasan del sprint 1 al siguiente.
