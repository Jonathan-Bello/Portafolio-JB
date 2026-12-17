---
id: "noche-de-animas-arte-en"
title: "Noche de Ánimas: art library website"
description: "Static website organizing the art of Noche de Ánimas: card catalog, characters, approved cards, collaboration guide and a history with approval evidence."
publishDate: 2026-11-20
cover: "@assets/coversProjects/videojuegos/noche-de-animas-arte-cover.webp"
screenshots:
  - "@assets/coversProjects/videojuegos/noche-de-animas-arte-seccion-1.webp"
  - "@assets/coversProjects/videojuegos/noche-de-animas-arte-seccion-2.webp"
screenshotCaptions:
  - "Home page with the La Llorona card and the collaboration guide."
  - "Catalog of 135 pieces with search and filters by card type."
techs:
  - HTML
  - CSS
  - JavaScript
  - Python
  - Git LFS
category: ["web","games"]
url: "https://jonathan-bello.github.io/Noched-de-animas-arte/"
author: "jonathan-bello"
result: "A website and repository that act as the single source of the art, with documented approvals and verifiable export."
isRelevant: false
---

Noche de Ánimas needed a place where the illustrations for its cards, characters and icons could live without losing track of which version was approved and which was not. This library is that place: a static website to browse and a repository that stores every asset with its history.

## Development and technical challenge

The site has a card catalog with search and filters, a characters page, approved cards, a design system, icons, a collaboration guide and downloads. Behind it there is a JSON catalog with the final cards, the evidence of every approval and a registry of all files with their SHA-256 hash.

The challenge was treating art like code: versioned, verifiable and reproducible. A verifier checks the catalog and an exporter delivers only approved cards, with their hashes, to the game's other two projects. The art is produced with AI support under a review workflow, and later deliveries are not promoted to canon until they are approved.

## Technologies used

1. HTML, CSS and JavaScript
2. Python (verifier and exporter)
3. JSON as the catalog
4. Git LFS for the originals

## Result

A single source of the game's art, with documented approvals and verifiable export, shared by the card game and the 3D game.
