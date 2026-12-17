---
id: "noche-de-animas-arte"
title: "Noche de Ánimas: sitio y biblioteca de arte"
description: "Sitio estático que organiza el arte de Noche de Ánimas: catálogo de cartas, personajes, cartas aprobadas, guía de colaboración e historial con evidencia de aprobación."
publishDate: 2026-11-20
cover: "@assets/coversProjects/videojuegos/noche-de-animas-arte-cover.webp"
screenshots:
  - "@assets/coversProjects/videojuegos/noche-de-animas-arte-seccion-1.webp"
  - "@assets/coversProjects/videojuegos/noche-de-animas-arte-seccion-2.webp"
screenshotCaptions:
  - "Página de inicio con la carta de La Llorona y la guía de colaboración."
  - "Catálogo de 135 piezas con búsqueda y filtros por tipo de carta."
techs:
  - HTML
  - CSS
  - JavaScript
  - Python
  - Git LFS
category: ["web","games"]
url: "https://jonathan-bello.github.io/Noched-de-animas-arte/"
author: "jonathan-bello"
result: "Un sitio y repositorio que sirven como única fuente del arte, con aprobaciones documentadas y exportación verificable."
isRelevant: false
---

Noche de Ánimas necesitaba un lugar donde vivieran las ilustraciones de sus cartas, personajes e íconos sin perder el rastro de qué versión se aprobó y cuál no. Esta biblioteca es ese lugar: un sitio estático para consultar y un repositorio que guarda cada recurso con su historia.

## Desarrollo y reto técnico

El sitio tiene catálogo de cartas con búsqueda y filtros, ficha de personajes, cartas aprobadas, sistema de diseño, íconos, guía para colaborar y descargas. Detrás hay un catálogo en JSON con las cartas finales, la evidencia de cada aprobación y un registro de todos los archivos con su huella SHA-256.

El reto fue tratar el arte como se trata el código: versionado, verificable y reproducible. Un verificador comprueba el catálogo y un exportador entrega solo las cartas aprobadas, con sus hashes, a los otros dos proyectos del juego. El arte se produce con apoyo de IA bajo un flujo de revisión, y las entregas posteriores no se promueven a canon hasta que se aprueban.

## Tecnologías utilizadas

1. HTML, CSS y JavaScript
2. Python (verificador y exportador)
3. JSON como catálogo
4. Git LFS para los originales

## Resultado

Una fuente única del arte del juego, con aprobaciones documentadas y exportación verificable, que comparten el juego de cartas y el juego 3D.
