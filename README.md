# Blog

Blog estático, sin dependencias, diseñado para publicarse con GitHub Pages.

Disponible en: <https://maufq.github.io/blog/>

## Características

- **Sin dependencias ni paso de build**: HTML semántico, CSS moderno y JavaScript ligero.
- **Modo claro y oscuro**: respeta la preferencia del sistema, guarda tu elección y evita destellos al cargar.
- **Paleta de comandos (`⌘K` / `Ctrl+K` / `/`)**: búsqueda instantánea sin distinción de acentos sobre todos los artículos y acciones rápidas desde cualquier página.
- **Filtros por tema**: filtrado instantáneo en portada (`Todos`, `Proyectos`, `Ingeniería`, `Escritura`, `Foco`).
- **Experiencia de lectura**: barra de progreso superior, índice lateral fijo (*Table of Contents*) autogenerado en artículos largos, enlaces profundos `#` en títulos, botón de copiar enlace, navegación anterior/siguiente y visor galería con teclado (`←`/`→`/`Esc`).
- **SEO y sindicación**: feed RSS (`feed.xml`), `sitemap.xml`, `robots.txt`, página `404.html` personalizada, favicon SVG y metadatos Open Graph.

## Escribir un artículo

1. Copia `posts/bienvenido.html` y ponle un nombre URL amigable, por ejemplo `posts/mi-articulo.html`.
2. Cambia su título, fecha, tiempo de lectura, etiqueta, descripción, metadatos `og:*`, contenido y enlaces de navegación (`article-nav`).
3. Añade su tarjeta con `data-tags` dentro de la sección `#articulos` de `index.html` (y actualiza el catálogo `ARTICLES` en `assets/js/main.js` para que aparezca en el buscador `⌘K`).
4. Añade la nueva entrada a `feed.xml` y `sitemap.xml`.
5. Haz *commit* y *push* a `main`.

## Cómo funcionan los despliegues

Este repositorio utiliza **GitHub Pages** sirviendo la rama `gh-pages` con despliegue automático mediante **GitHub Actions** (`.github/workflows/deploy.yml`).

### Flujo automático

Con cada *push* a `main` (o ejecutando manualmente el workflow desde la pestaña *Actions*):

1. Se valida que existan los archivos principales (`index.html`, `404.html`, `feed.xml`, `sitemap.xml`, `robots.txt`, `assets/css/styles.css`, `assets/js/main.js`).
2. Se actualiza automáticamente la rama `gh-pages` con todos los archivos publicados y `.nojekyll`.

### Vista previa local

```bash
python3 -m http.server 8000
```

Y abre <http://localhost:8000> en el navegador.
