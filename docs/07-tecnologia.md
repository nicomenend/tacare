# Tecnología

## a) Qué usamos y por qué

- **HTML, CSS y JavaScript puros.** Sin frameworks ni paso de compilación. Para un prototipo de tres pantallas nos pareció más simple y todos podemos leer el código sin instalar nada.
- **Sin librerías.** Los íconos son SVG escritos en `app.js` y el QR es un dibujo SVG generado con código.
- **Google Fonts** (DM Sans y Manrope). Es lo único externo. Sin internet la página funciona igual con la tipografía del sistema.
- **Datos en `localStorage`**, bajo la clave `tacare.v1`. Ahí quedan la medicación, las citas, el estado de la llamada y si están vinculados. Las fotos de pastilla se reducen a 240 px y se guardan como texto en la misma clave.
- **Sincronización con el evento `storage`.** Cuando una pestaña guarda, las otras pestañas del mismo navegador se enteran y vuelven a dibujarse.
- **Publicación en GitHub Pages**, directo desde la rama `main`.

Límites que conviene saber: la sincronización no cruza dispositivos ni navegadores distintos; el QR y la llamada son simulaciones; y no hay recordatorios con notificación del sistema.

## b) Ejecutarlo en local

1. Clonar o descargar el repositorio.
2. Abrir `index.html` con doble clic, o, mejor:
   ```bash
   python -m http.server 8000
   ```
   y abrir http://localhost:8000.
3. Para ver la sincronización, abrir la misma dirección en dos pestañas con `?rol=paciente` en una y `?rol=cuidador` en la otra.
4. Si algo queda raro, el menú de Marcos tiene "Reiniciar demo". También se puede borrar `tacare.v1` desde las herramientas del navegador.

## c) Publicar o actualizar la versión en línea

Primera vez: Settings → Pages → "Deploy from a branch" → `main` / `(root)`.

Para actualizar, basta con subir los cambios a `main` (`git add`, `git commit`, `git push`). GitHub Pages republica solo, normalmente en un par de minutos. Todas las rutas son relativas, por eso funciona dentro de `/tacare/`.

## d) Para entender el proyecto

- `index.html` solo tiene el esqueleto: el título, los dos teléfonos vacíos y los contenedores de modales.
- `app.js` está ordenado así: utilidades e íconos, estado (`seed`, `load`, `save`, `commit`), vistas de paciente y cuidador, modales, escáner, acciones y arranque. Cualquier cambio de datos pasa por `commit(fn)`, que guarda y vuelve a dibujar.
- `styles.css` trae todo el estilo. Debajo de 860 px de ancho se muestra un teléfono a la vez con pestañas.
- Las acciones de los botones se declaran con `data-action="..."` en el HTML y se resuelven en el objeto `A` de `app.js`.
- `docs/figma/` tiene las capturas del prototipo que se usaron de referencia.
