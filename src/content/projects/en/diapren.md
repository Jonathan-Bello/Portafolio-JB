---
id: "diapren-en"
title: "DiaPren: prenatal diagnosis center website"
description: "Static Astro website for a prenatal diagnosis center, built from Figma, with study pages, medical team, genetics pricing and responsive layouts defined in code."
publishDate: 2026-12-15
cover: "@assets/coversProjects/sitios-web/diapren-cover.webp"
screenshots:
  - "@assets/coversProjects/sitios-web/diapren-seccion-1.webp"
  - "@assets/coversProjects/sitios-web/diapren-seccion-2.webp"
  - "@assets/coversProjects/sitios-web/diapren-seccion-3.webp"
screenshotCaptions:
  - "Studies for every stage of pregnancy in cards with clinical imagery."
  - "International endorsements in an infinite carousel."
  - "Genetics studies with prices, shown as cards on mobile."
techs:
  - Astro.js
  - Tailwind CSS
  - Content Collections
  - TypeScript
category: ["web"]
url: "https://diapren.netlify.app/"
author: "jonathan-bello"
result: "A 12-page static site with basic SEO, a sitemap and optimized images."
isRelevant: false
---

DiaPren is the website of a prenatal diagnosis center in Mexico City. Its content is informational: ultrasound, genetics and fetal cardiology studies, specialist profiles, genetics pricing and contact details. It is aimed at pregnant patients and referring doctors.

## Development and technical challenge

The client delivered the design in Figma, and my job was to build it faithfully in code and solve the responsive layouts. The Figma file only covered desktop, so the mobile and tablet views were defined directly in code.

Three challenges stood out. The six study pages have different blocks, solved with a content collection and a typed block schema. The genetics price tables turn into cards on mobile. And a header overlapping the hero switches to a solid background on scroll, built as a Web Component compatible with view transitions.

## Technologies used

1. Astro.js
2. Tailwind CSS
3. Content Collections
4. TypeScript

## Result

A static 12-page site (home, services, six studies, genetics studies, about, contact and 404) with basic SEO, a sitemap and optimized images.
