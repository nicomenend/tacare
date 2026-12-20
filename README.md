https://nicomenend.github.io/tacare/

# TaCare

TaCare es una app web para seguir la medicación de una persona que sale del hospital. Tiene dos vistas: la de Elena, la paciente, que confirma sus tomas con un botón grande, y la de Marcos, su cuidador, que ve esas confirmaciones en su panel, gestiona la medicación y las citas, y puede recibir una llamada de Elena.

Es el proyecto de Progreso 3 del NRC 5447 (Equipo 03). Partimos del prototipo que hicimos en Figma Make.

## Cómo está hecha

HTML, CSS y JavaScript sin frameworks. No hay servidor: los datos se guardan en `localStorage`, así que las dos vistas se sincronizan entre pestañas del mismo navegador, no entre dos teléfonos distintos. El QR de vinculación y la llamada son simulados. Más detalle en [docs/07-tecnologia.md](docs/07-tecnologia.md).


## Publicarla en GitHub Pages

Subir los archivos a la raíz de la rama `main`, ir a Settings → Pages, elegir "Deploy from a branch", rama `main` y carpeta `/ (root)`. A los pocos minutos queda en la URL de arriba.

## Enlaces

- Repositorio: https://github.com/nicomenend/tacare
- [Sprints y diferencias con Figma](docs/05-sprints.md)
- [Uso de IA](docs/06-ia.md)
- [Tecnología](docs/07-tecnologia.md)
- [Taller ágil](docs/taller-agil.docx)


Equipo 03, NRC 5447:

- Nicolás Menéndez 
- Felipe Haro
- Esteban López
- José Cevallos

Repositorio: https://github.com/nicomenend/tacare
