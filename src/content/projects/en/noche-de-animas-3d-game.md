---
id: "noche-de-animas-3d-en"
title: "Noche de Ánimas 3D: online cooperative horror"
description: "Browser 3D game for up to four investigators against an anima, with online matches without a dedicated server and proximity voice chat."
publishDate: 2026-11-18
cover: "@assets/coversProjects/videojuegos/noche-de-animas-3d-cover.webp"
screenshots:
  - "@assets/coversProjects/videojuegos/noche-de-animas-3d-seccion-1.webp"
  - "@assets/coversProjects/videojuegos/noche-de-animas-3d-seccion-2.webp"
screenshotCaptions:
  - "Night summary before entering the house: the rules of the night and available items."
  - "The house in third person, with a flashlight and on-screen tutorial."
techs:
  - JavaScript
  - Three.js
  - WebRTC
  - PeerJS
  - Web Audio API
category: ["games"]
url: "https://jonathan-bello.github.io/Noche-de-animas-3D/juego/"
author: "jonathan-bello"
result: "A playable demo with online rooms, proximity voice and a house with decoration and investigation tools."
isRelevant: true
---

Noche de Ánimas 3D brings the card game into a house you walk through in 3D. Up to four investigators enter together while the anima, controlled by a bot, stalks them. You gather clues with tools such as a thermometer, EMF detector, recorder or camera, deduce which anima it is, and leave before dawn.

## Development and technical challenge

The main challenge was playing online without a server of my own. Whoever creates the room is the host: their browser runs the match and shares the state, players connect directly through WebRTC and PeerJS only introduces them with the room code. The site ships as static files.

I also implemented proximity voice, and the captured phrases the house uses stay only in each player's tab memory and are erased when it closes. There are also house-specific rules such as night events, lights, fuses, photos and money, plus a compiler that checks doors, bed supports and furniture overlaps before generating the demo.

## Technologies used

1. JavaScript
2. Three.js
3. WebRTC
4. PeerJS
5. Web Audio API

## Result

A 3D demo playable online, with hard-edged low-poly characters and house, showing how to bring a tabletop game into a real-time experience.
