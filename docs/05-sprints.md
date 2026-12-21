# Sprints

# Sprints

Borrador hecho el 20 de diciembre de 2026 con lo que ya está armado partiendo del prototipo de Figma Make. Todavía nos falta probar la app en celular y en compu, así que aquí no ponemos resultados de pruebas. El backlog completo (H1 a H12) está en [taller-agil.docx](taller-agil.docx).

## Sprint 1 (planeado del 7 al 13 de diciembre)

Estas son las fechas que pusimos en el taller, no son fechas de cierre real. La idea del sprint era vincular a la paciente con el cuidador y ver la confirmación de una toma al momento.

- **H1 (Panel "Mi día" con la tarea principal en letra grande):** quedó a medias. Solo sale la próxima toma con nombre, hora y dosis grandes; todavía faltan "Más tarde" y "Mañana".
- **H2 (Confirmar la toma con un toque):** hecha, falta probarla. El botón verde marca la toma, guarda la hora real en que se tocó y muestra un aviso en pantalla.
- **H3 (El cuidador ve la confirmación al instante):** hecha en demo, falta probarla en dos equipos. Marcos ve el cambio, el contador y el aviso "Elena confirmó X a las HH:MM" entre pestañas del mismo navegador, pero con `localStorage` no se sincroniza entre dos celulares distintos y por ahora no vamos a armar un backend.
- **H4 (Vincularse escaneando QR):** simulada. Está la pantalla con el botón "Escanear QR de Marcos" que simula la lectura sin abrir la cámara, y Marcos se puede desvincular desde su menú para repetir la prueba.

## Cambios frente a Figma

Comparamos la app con las 10 capturas guardadas en [figma/](figma/) y ajustamos varias cosas:

- El saludo ya no dice "Buenos días" fijo, sino que cambia a "Buenas tardes" o "Buenas noches" según la hora porque abrirlo a las 4 de la tarde y ver buenos días quedaba raro.
- En el aviso de toma quitamos la hora programada fija ("a las 20:30") y pusimos la hora real en que se tocó el botón porque H2 pide la hora de confirmación; todavía falta confirmar con el equipo cuál dejamos.
- La cita no tiene el "21 dic" fijo sino el día siguiente a la primera vez que se carga la página, para que no salga ya vencida con "Sin citas próximas".
- En celular no caben dos teléfonos lado a lado como en el diseño, así que se muestra uno a la vez sin marco y con pestañas para cambiar entre Paciente y Cuidador.
- Pusimos DM Sans y Manrope desde Google Fonts eligiéndolas a ojo porque nos falta revisar cuáles fuentes usa exactamente Figma Make.
- En el escáner QR agregamos una animación y la confirmación simulada en vez de dejar una imagen estática, sin pedir permisos de cámara porque no hacía falta para la demo.
- La llamada pasó de ser dos pantallas quietas a tener el flujo completo (llamando, contestar, rechazar, colgar y llamada perdida a los 30 s) para que el botón de Elena de verdad haga algo.
- El menú de Marcos no traía nada, así que le pusimos "Desvincular" y "Reiniciar demo" para repetir pruebas sin estar borrando datos del navegador a mano.
