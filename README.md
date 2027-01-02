# Blog

Blog estático, sin dependencias, diseñado para publicarse con GitHub Pages.

Disponible en: <https://maufq.github.io/blog/>

## Características

- **Sin dependencias ni paso de build**: HTML semántico, CSS moderno y JavaScript ligero.
- **Modo claro y oscuro**: respeta la preferencia del sistema y permite cambiar manualmente desde la cabecera.
- **Experiencia de lectura**: barra de progreso en artículos, navegación anterior/siguiente y visor ampliado al hacer clic en las imágenes.
- **RSS y metadatos**: feed en `feed.xml`, favicon SVG y etiquetas Open Graph en todas las páginas.

## Escribir un artículo

1. Copia `posts/bienvenido.html` y ponle un nombre URL amigable, por ejemplo `posts/mi-articulo.html`.
2. Cambia su título, fecha, tiempo de lectura, descripción, metadatos `og:*`, contenido y enlaces de navegación (`article-nav`).
3. Añade su tarjeta dentro de la sección `#articulos` de `index.html` (y mueve la clase `post-card-featured` si quieres destacarlo).
4. Añade la nueva entrada al principio de `feed.xml`.
5. Haz *commit* y *push* a `main`.

Para editar la portada, modifica `index.html`. Los estilos compartidos están en `assets/css/styles.css` y el comportamiento interactivo en `assets/js/main.js`.

## Cómo funcionan los despliegues

Este repositorio utiliza **GitHub Pages** sirviendo la rama `gh-pages` con despliegue automático mediante **GitHub Actions** (`.github/workflows/deploy.yml`).

### Flujo automático

Con cada *push* a `main` (o ejecutando manualmente el workflow desde la pestaña *Actions*):

1. Se valida que existan los archivos principales (`index.html`, `feed.xml`, `assets/css/styles.css`, `assets/js/main.js`).
2. Se actualiza automáticamente la rama `gh-pages` con `index.html`, `feed.xml`, `assets/`, `posts/` y `.nojekyll`.

### Vista previa local

```bash
python3 -m http.server 8000
```

Y abre <http://localhost:8000> en el navegador.

### Publicación manual (respaldo)

Si alguna vez necesitas regenerar `gh-pages` a mano desde un clon local:

```bash
git checkout --orphan gh-pages
git rm -rf .
git checkout main -- index.html feed.xml assets posts
touch .nojekyll
git add index.html feed.xml assets posts .nojekyll
git commit -m "Deploy GitHub Pages"
git push --force origin gh-pages
```
