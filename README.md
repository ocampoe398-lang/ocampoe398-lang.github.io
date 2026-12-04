# Portafolio IT — Emanuel Zacarías Ocampo

Portafolio web profesional estático en **HTML5, CSS3 y JavaScript puro** (sin dependencias ni paso de build), diseñado en **modo oscuro como estilo principal** (con selector opcional a modo claro) y soporte **bilingüe ES / EN** sin recargar la página.

Orientado a posiciones remotas (Argentina GMT-3 e internacional) en **Análisis Funcional Jr., Sistemas ERP, Automatización de Procesos, Soporte de Aplicaciones y Desarrollo Junior**.

## Estructura del proyecto

```text
portfolio-emanuel-ocampo/
├── index.html                   # Portada principal (Hero, Proyectos, Experiencia, Habilidades, Formación, CV y Contacto)
├── proyecto.html                # Página individual tipo Case Study (13 secciones) para cada proyecto
├── cv.html                      # CV web imprimible / exportable a PDF con 3 perfiles y selector ES/EN
├── css/
│   └── styles.css               # Sistema visual Dark-first (azul eléctrico, cian y violeta) + Light + responsive
├── js/
│   ├── i18n.js                  # Diccionario completo ES / EN
│   ├── projects.js              # Configuración, habilidades y base de datos bilingüe de los 4 proyectos
│   ├── main.js                  # Interactividad de index.html (visor Hero, filtros, idioma, tema, scrollspy)
│   └── project-page.js          # Renderizador dinámico de cada Case Study (?id=...)
└── assets/
    ├── favicon.svg              # Favicon vectorial EO
    ├── cv/                      # Carpeta lista para tus PDFs de CV (General, Funcional/ERP y Dev/Python)
    └── screenshots/             # Carpeta lista para capturas reales de cada proyecto
```

## Cómo ejecutarlo localmente

Podés abrir `index.html` directamente en Chrome o Edge, o levantarlo con un servidor local simple:

```powershell
# Opción 1: Node.js (npx)
npx serve .

# Opción 2: Python
python -m http.server 8000
```

Luego abrí `http://localhost:8000` (o el puerto que indique `serve`).

## Cómo completar enlaces, capturas y PDFs reales

Todo se gestiona desde `js/projects.js`:

1. **Capturas reales de pantalla:** guardá las imágenes (usando datos ficticios) en `assets/screenshots/` y completá la propiedad `screenshot` en cada proyecto. Automáticamente reemplazan la representación visual esquemática.
2. **Repositorios individuales de GitHub:** cuando publiques cada proyecto en tu cuenta `github.com/ocampoe398-lang`, completá `repoUrl` en `js/projects.js`.
3. **Demos adicionales:** `MenuQR` ya apunta a `https://menuqr-1298a.web.app`. Si publicás videos demo o entornos de prueba para los demás proyectos, completá `demoUrl`.
4. **PDFs dedicados de CV:** guardá tus PDFs en `assets/cv/` y completá `PORTFOLIO_CONFIG.cv` (`generalPdf`, `funcionalPdf`, `devPdf`) en `js/projects.js`.

## Cómo publicarlo gratis

### Opción A — GitHub Pages (Recomendado)
1. Creá un repositorio público llamado `ocampoe398-lang.github.io` en tu cuenta de GitHub.
2. Subí todos los archivos de esta carpeta a la rama `main`.
3. En **Settings → Pages → Build and deployment**, elegí **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guardá.
4. En 1–2 minutos estará publicado en `https://ocampoe398-lang.github.io`.

### Opción B — Netlify
1. Entrá a [app.netlify.com/drop](https://app.netlify.com/drop) o conectá el repositorio de GitHub.
2. Arrastrá la carpeta `portfolio-emanuel-ocampo` (sin comando de build, directorio de publicación `.`).
3. Netlify generará una URL HTTPS automáticamente.
