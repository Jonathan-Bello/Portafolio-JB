---
id: "noche-de-animas-cartas-en"
title: "Noche de Ánimas: deduction card game"
description: "Asymmetric deduction card game inspired by Mexican folklore: one anima against one to four investigators, with a TypeScript rules engine and a 3D table in the browser."
publishDate: 2026-11-14
cover: "@assets/coversProjects/videojuegos/noche-de-animas-cartas-cover.webp"
screenshots:
  - "@assets/coversProjects/videojuegos/noche-de-animas-cartas-seccion-1.webp"
  - "@assets/coversProjects/videojuegos/noche-de-animas-cartas-seccion-2.webp"
screenshotCaptions:
  - "3D table with the card hand and the night's role selection."
  - "Table with the deduction pad and the match log."
techs:
  - TypeScript
  - Node.js
  - Three.js
  - Web Audio API
  - Python
category: ["games"]
author: "jonathan-bello"
result: "A game playable in the browser with rulebook v7, a tested rules engine and tools to measure balance."
isRelevant: true
---

Noche de Ánimas is an asymmetric deduction card game. One player embodies the anima, a hidden presence from Mexican folklore, while one to four investigators try to uncover who it is using evidence, tools and support cards. It is the project where I combine what I enjoy most: game design, programming and the idea of learning by playing.

## Development and technical challenge

The core is a TypeScript rules engine with no dependencies and a seed: the same seed replays the same match. That makes it possible to test the rules with bots, replay matches and find bugs reproducibly.

On top of that engine I built the 3D table with Three.js. It is a static page with no framework or build step, and its sound effects are synthesized in the browser with the Web Audio API. I also built a simulation lab to measure the game's balance with reproducible experiments, layered bots and statistical analysis in Python.

The most interesting challenge was keeping rules, engine and interface consistent while the rulebook kept changing. That is why the engine is the single source of rules and everything else consumes it.

## Technologies used

1. TypeScript
2. Node.js
3. Three.js
4. Web Audio API
5. Python

## Result

A game that can be played in the browser against bots, with a current rulebook, a tested rules engine and tools to tune the balance with data.
