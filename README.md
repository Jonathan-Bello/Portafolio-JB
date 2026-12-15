# Portafolio Jonathan Bello

## Link del proyecto publicado

https://jonathanbello.com/

## Descripción

Sitio personal de Jonathan Bello: docente, mentor de proyectos y desarrollador de software. Es la fuente principal sobre su trabajo e incluye proyectos, blog, cursos, trayectoria, contacto y aviso de privacidad, en español e inglés.

## Rol

Desarrollador web y diseñador. Todo el diseño, las animaciones SVG y el contenido son propios.

## Tecnologías usadas

- Astro 6 (salida `server`, adaptador de Vercel)
- Tailwind CSS 4
- React (solo para renderizar Heroicons en servidor)
- Astro DB (comentarios del blog, en pausa)
- Nodemailer (formulario de contacto)
- Vercel Web Analytics y Speed Insights

## Requisitos

- Node.js 22.12 o superior (ver `.nvmrc`)
- npm
- Variables de entorno, todas opcionales y solo de servidor:
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: envío del formulario de contacto.
  - `CONTACT_TO_EMAIL`: correo que recibe los mensajes.
- Para compilar en local sin base de datos remota: `ASTRO_DATABASE_FILE=/tmp/dev.db npm run build`.

## Retos técnicos

- Sistema de animaciones SVG propio (trazos, rebotes, fuego, balón) activado con `IntersectionObserver` y respetando `prefers-reduced-motion`.
- Contenido bilingüe con colecciones de proyectos y blog separadas por idioma.
- Fuentes con la API de Astro y datos estructurados (`Person`, `WebSite`, `BlogPosting`) para SEO.
- Formulario con intención de contacto y honeypot, sin servicios externos.
- `astro check` aún no está en el build: el servidor de lenguaje es incompatible con Astro 6.4.

## Resultado

Un sitio que presenta los tres roles con proyectos reales, reseñas verificables de EDteam y animación como lenguaje visual.

## Fecha de referencia

- Primer commit del repositorio: pendiente de confirmar (el clon es superficial).

## Notas para portafolio

- Categoría sugerida: `web`.
- ¿Destacado? Sí, es la carta de presentación de Jonathan.
- Entrada independiente.

## Créditos

Desarrollado por Jonathan Alexis Bello López.
