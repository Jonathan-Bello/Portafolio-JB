---
id: "noche-de-animas-3d"
title: "Noche de Ánimas 3D: terror cooperativo en línea"
description: "Juego 3D en el navegador para hasta cuatro investigadores contra un ánima, con partidas en línea sin servidor propio y voz por cercanía."
publishDate: 2026-11-18
cover: "@assets/coversProjects/videojuegos/noche-de-animas-3d-cover.webp"
screenshots:
  - "@assets/coversProjects/videojuegos/noche-de-animas-3d-seccion-1.webp"
  - "@assets/coversProjects/videojuegos/noche-de-animas-3d-seccion-2.webp"
screenshotCaptions:
  - "Resumen de la noche antes de entrar a la casona: reglas del día y objetos disponibles."
  - "La casona recorrida en tercera persona, con linterna y tutorial en pantalla."
techs:
  - JavaScript
  - Three.js
  - WebRTC
  - PeerJS
  - Web Audio API
category: ["games"]
url: "https://jonathan-bello.github.io/Noche-de-animas-3D/juego/"
author: "jonathan-bello"
result: "Demo jugable con sala en línea, voz por cercanía y una casona con decoración y herramientas de investigación."
isRelevant: true
---

Noche de Ánimas 3D lleva el juego de cartas a una casona que se recorre en 3D. Hasta cuatro investigadores entran juntos mientras el ánima, controlada por un bot, los acecha. Hay que reunir pistas con herramientas como termómetro, detector EMF, grabadora o cámara, deducir qué ánima es y salir antes del alba.

## Desarrollo y reto técnico

El reto principal fue jugar en línea sin tener un servidor propio. Quien crea la sala es el anfitrión: su navegador corre la partida y reparte el estado, los jugadores se conectan directamente con WebRTC y PeerJS solo los presenta con el código de la sala. El sitio se publica como archivos estáticos.

También implementé voz por cercanía, y las frases captadas que usa la casona se guardan solo en la memoria de la pestaña de cada jugador y se borran al cerrarla. Además hay reglas propias de la casona, como suceso nocturno, luces, fusibles, fotos y dinero, y un compilador que comprueba puertas, apoyos de camas y superposiciones de muebles antes de generar la demo.

## Tecnologías utilizadas

1. JavaScript
2. Three.js
3. WebRTC
4. PeerJS
5. Web Audio API

## Resultado

Una demo 3D jugable en línea, con personajes y casona de estilo low poly de aristas duras, que muestra cómo llevar un juego de mesa a una experiencia en tiempo real.
