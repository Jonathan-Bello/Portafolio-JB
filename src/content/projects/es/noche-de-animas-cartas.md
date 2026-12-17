---
id: "noche-de-animas-cartas"
title: "Noche de Ánimas: juego de cartas de deducción"
description: "Juego de cartas asimétrico de deducción con leyendas del folclor mexicano: un ánima contra de uno a cuatro investigadores, con motor de reglas en TypeScript y mesa 3D en el navegador."
publishDate: 2026-11-14
cover: "@assets/coversProjects/videojuegos/noche-de-animas-cartas-cover.webp"
screenshots:
  - "@assets/coversProjects/videojuegos/noche-de-animas-cartas-seccion-1.webp"
  - "@assets/coversProjects/videojuegos/noche-de-animas-cartas-seccion-2.webp"
screenshotCaptions:
  - "Mesa 3D con la mano de cartas y la elección de rol de la noche."
  - "Mesa con el bloc de deducción y la bitácora de la partida."
techs:
  - TypeScript
  - Node.js
  - Three.js
  - Web Audio API
  - Python
category: ["games"]
author: "jonathan-bello"
result: "Juego jugable en el navegador con reglamento v7, motor de reglas con pruebas y herramientas para medir el balance."
isRelevant: true
---

Noche de Ánimas es un juego de cartas asimétrico de deducción. Un jugador encarna al ánima, una presencia del folclor mexicano cuya identidad está oculta, y de uno a cuatro investigadores intentan descubrir quién es usando evidencias, herramientas y cartas de apoyo. Es el proyecto con el que mezclo lo que más disfruto: diseño de juegos, programación y la idea de aprender jugando.

## Desarrollo y reto técnico

El corazón del proyecto es un motor de reglas en TypeScript, sin dependencias y con semilla: la misma semilla repite la misma partida. Eso permite probar las reglas con bots, repetir partidas y encontrar errores de forma reproducible.

Sobre ese motor construí la mesa 3D con Three.js. Es una página estática, sin framework ni paso de compilación, con los efectos de sonido sintetizados en el navegador con Web Audio API. También armé un laboratorio de simulación para medir el balance del juego con experimentos reproducibles, bots por capas y análisis estadístico en Python.

El reto más interesante fue mantener coherentes las reglas, el motor y la interfaz mientras el reglamento cambiaba. Por eso el motor es la única fuente de reglas y todo lo demás lo consume.

## Tecnologías utilizadas

1. TypeScript
2. Node.js
3. Three.js
4. Web Audio API
5. Python

## Resultado

Un juego que se puede jugar en el navegador contra bots, con reglamento vigente, un motor de reglas probado y herramientas para ajustar el balance con datos.
