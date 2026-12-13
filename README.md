# Portfolio estilo Persona 3 Reload — Heather

Portfolio personal con un menú inspirado en Persona 3 Reload. Es un sitio estático: no necesita dependencias ni base de datos, y está organizado en **Modelo–Vista–Controlador**.

## Pantallas

- **Inicio:** menú con Proyectos, Habilidades, Fotografía y Sobre mí.
- **Proyectos:** tarjetas destacadas con enlace a GitHub.
- **Habilidades:** perfil de desarrollador y arsenal técnico en tarjetas.
- **Fotografía:** álbumes con galería de miniaturas, vista ampliada y lightbox.
- **Sobre mí:** texto en primera persona.

Cada pantalla tiene su propio fondo. Solo se reproduce el vídeo de la pantalla activa y el resto queda en pausa.

## Estructura

```
├── index.html            Vista: marcado de todas las pantallas
├── css/
│   └── style.css         Estilos (variables de color al inicio)
├── js/
│   ├── model.js          Datos: proyectos destacados, habilidades y álbumes
│   ├── view.js           DOM: render, letras, transiciones, sonido, lightbox
│   └── controller.js     Eventos: teclado, ratón y navegación
├── assets/
│   ├── video/            Fondos en vídeo (bg, projects_bg, skills_bg, sub_bg)
│   │                     y about_bg_static.jpg para Sobre mí
│   ├── fotografia/       Fotos de cada álbum y sus miniaturas (thumbs/)
│   ├── projects/         Imágenes de las tarjetas de proyectos
│   ├── cursors/          Cursores animados (normal.png, link.png)
│   ├── sfx/              Sonidos del menú (hover, select, back)
│   └── fonts/            Fuente BM Space
└── server.js             Servidor local con recarga automática (opcional)
```

## Editar contenido

- **js/model.js:** proyectos destacados (`featured`), habilidades (`p3rStats`) y álbumes de fotos (`albums`).
- **index.html:** nombre (`<h1 id="big-name">` y `<title>`), texto de Sobre mí y enlaces de la portada.
- **css/style.css:** colores en las variables de `:root`.

## Ejecutar en local

Abre una terminal en la carpeta del proyecto y elige una opción:

Con el servidor de Python:

```
python -m http.server 8000
```

Luego abre http://localhost:8000

Con el servidor incluido (requiere Node.js), que recarga la página al guardar cambios:

```
node server.js
```

Luego abre http://127.0.0.1:8080

Conviene usar un servidor en vez de abrir `index.html` directamente: en muchos navegadores, al abrir el archivo como `file://` no cargan los sonidos ni los vídeos.

## Publicar en GitHub Pages

Settings → Pages → Deploy from branch → `main` → `/ (root)`.

Sitio publicado: https://heatherfzst.github.io/HthrFzportfolio/

## Controles

**Menú de inicio**
- ↑ / ↓ para elegir una sección, Enter para entrar, o clic en la sección.

**Todas las pantallas**
- Esc vuelve al menú.

**Fotografía**
- ← / → cambian de foto.
- Enter, o un clic en la foto, abre la foto actual en grande.
- En el lightbox: PREV / NEXT cambian de foto y Esc lo cierra.

**Habilidades**
- ← / → o Q / E repiten la animación de las tarjetas.
