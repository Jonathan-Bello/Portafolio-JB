---
id: "diapren"
title: "DiaPren: sitio de un centro de diagnóstico prenatal"
description: "Sitio estático en Astro para un centro de diagnóstico prenatal, maquetado desde Figma, con páginas de estudios, equipo médico, precios de genética y responsive definido en código."
publishDate: 2026-12-15
cover: "@assets/coversProjects/sitios-web/diapren-cover.webp"
screenshots:
  - "@assets/coversProjects/sitios-web/diapren-seccion-1.webp"
  - "@assets/coversProjects/sitios-web/diapren-seccion-2.webp"
  - "@assets/coversProjects/sitios-web/diapren-seccion-3.webp"
screenshotCaptions:
  - "Estudios para cada etapa del embarazo en tarjetas con imagen clínica."
  - "Avales internacionales en un carrusel infinito."
  - "Estudios de genética con precios, que en móvil pasan a tarjetas."
techs:
  - Astro.js
  - Tailwind CSS
  - Content Collections
  - TypeScript
category: ["web"]
url: "https://diapren.netlify.app/"
author: "jonathan-bello"
result: "Sitio estático de 12 páginas con SEO básico, sitemap e imágenes optimizadas."
isRelevant: false
---

DiaPren es el sitio de un centro de diagnóstico prenatal en la Ciudad de México. Su contenido es informativo: estudios de ultrasonido, genética y cardiología fetal, perfiles de sus especialistas, lista de precios de genética y datos de contacto. Está dirigido a pacientes embarazadas y a médicos que refieren.

## Desarrollo y reto técnico

El diseño lo entregó el cliente en Figma, y mi trabajo fue llevarlo a código tal como estaba y resolver el responsive. El Figma solo traía la versión de escritorio, así que la vista de móvil y tableta se definió directamente en código.

Los retos más interesantes fueron tres. Las seis páginas de estudio tienen bloques distintos, y las resolví con una content collection y un esquema de bloques tipados. Las tablas de precios de genética, que en móvil pasan a tarjetas. Y un encabezado superpuesto al hero que cambia a fondo sólido al hacer scroll, hecho como Web Component compatible con view transitions.

## Tecnologías utilizadas

1. Astro.js
2. Tailwind CSS
3. Content Collections
4. TypeScript

## Resultado

Un sitio estático de 12 páginas (inicio, servicios, seis estudios, estudios de genética, quiénes somos, contacto y 404) con SEO básico, sitemap e imágenes optimizadas.
