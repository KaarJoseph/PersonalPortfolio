# Portafolio de Kaar Joseph

Sitio personal en español (`/`) e inglés (`/en/`), publicado en <https://kaarjoseph.netlify.app>.

El inicio es una landing con todas las secciones. La portada usa las cuatro fotos del diseño original en un carrusel 3D. Tienen página propia la lista de proyectos, cada proyecto principal y los servicios, para que Google los encuentre por separado.

Las escenas 3D usan CSS 3D, un lienzo 2D y WebGL, sin librerías. Para que el sitio siga fluido: no usar `backdrop-filter` ni `blur()` en secciones nuevas, y animar solo `transform` y `opacity`.

## Editar

Todo el texto, los proyectos, los enlaces y las tecnologías están en `src/content.mjs`. Después de cambiarlo:

```powershell
node src/build.mjs
```

Ese comando no necesita instalar nada. Vuelve a escribir las páginas, `sitemap.xml`, `robots.txt`, `404.html` y `_headers` (caché de Netlify); hay que subirlos a Git junto con el cambio.

## Ver en local

```powershell
node src/ver.mjs
```

Abre <http://localhost:4180>.

## Archivos

| Archivo | Qué es |
|---|---|
| `src/content.mjs` | Contenido en los dos idiomas |
| `src/build.mjs` | Plantillas, datos estructurados y mapa del sitio |
| `src/ver.mjs` | Servidor de vista previa |
| `assets/site/inicio.css` | Cabecera y portada |
| `assets/site/estilo.css` | Diseño de las demás secciones |
| `assets/site/sitio.js` | Portada, menú, buscador (Ctrl K o `/`) y formulario |
| `assets/site/escena.js` | Vitrina, esfera y demás escenas 3D |
| `assets/site/campo.js` | Campo de puntos que se transforma por sección: cordillera, esfera, río, anillo y Ecuador |
| `assets/site/pantallas/` | Capturas que se ven en las laptops y teléfonos |

El formulario usa Netlify Forms con el nombre `contacto-portafolio`. Tipografía: Mona Sans, con licencia OFL.
