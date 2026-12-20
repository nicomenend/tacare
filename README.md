https://nicomenend.github.io/tacare/

# TaCare

TaCare es una app de seguimiento de medicación para una persona que sale del hospital (Elena, la paciente) y un familiar que la acompaña a distancia (Marcos, el cuidador). Son dos pantallas distintas que comparten los mismos datos: cuando Elena confirma una toma, Marcos lo ve en su panel y recibe el aviso.

Es el proyecto de Progreso 3 del NRC 5447, Equipo 03. Esta versión sale del prototipo que hicimos en Figma Make y la construimos como página web para poder probarla en el celular y en el computador.

## Qué se puede hacer

- Elena ve su próxima toma en grande y la confirma con un solo botón.
- Marcos ve el contador de tomas (por ejemplo 2/2), el estado de cada una y recibe el aviso al instante.
- Elena puede llamar a Marcos: a él le aparece la llamada entrante y puede contestarla o rechazarla.
- Marcos gestiona la medicación (añadir, editar, borrar, con foto de la pastilla) y las citas médicas.
- Plan de cuidados y receta médica de demostración.
- Vinculación por QR, simulada (no usa la cámara).

## Cómo está armada

HTML, CSS y JavaScript puros. No hay servidor ni base de datos: los datos se guardan en `localStorage` del navegador y dos pestañas abiertas se sincronizan con el evento `storage`. Por eso la sincronización funciona entre pestañas o ventanas del mismo navegador, no entre dos teléfonos distintos. El detalle está en [docs/07-tecnologia.md](docs/07-tecnologia.md).

```
index.html     estructura de la página y los dos teléfonos
styles.css     estilos (escritorio y celular)
app.js         estado, pantallas, llamada, modales, QR simulado
docs/          documentación del proyecto
```

## Ejecutarlo en local

Opción rápida: abrir `index.html` con doble clic.

Opción recomendada (se comporta como en la web):

```bash
python -m http.server 8000
```

y abrir http://localhost:8000. Para probar la sincronización, abre la misma dirección en dos pestañas y agrega `?rol=paciente` en una y `?rol=cuidador` en la otra.

## Publicarlo en GitHub Pages

1. Subir `index.html`, `styles.css`, `app.js` y `docs/` a la raíz de la rama `main` del repositorio.
2. En GitHub: Settings → Pages → Source: "Deploy from a branch" → rama `main`, carpeta `/ (root)`.
3. Esperar un par de minutos. La página queda en la URL de la primera línea.

## Documentación

- [Taller ágil: backlog y plan de sprints](docs/taller-agil.docx)
- [Sprints y diferencias con Figma](docs/05-sprints.md)
- [Uso de IA](docs/06-ia.md)
- [Tecnología](docs/07-tecnologia.md)
- [Capturas del prototipo de Figma Make](docs/figma/)

## Equipo

Equipo 03, NRC 5447:

- Carlos Nicolás Menéndez Coba
- Felipe Haro
- Esteban López
- José Cevallos

Repositorio: https://github.com/nicomenend/tacare
