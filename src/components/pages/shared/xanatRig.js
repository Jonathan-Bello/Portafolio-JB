// @ts-nocheck
// Xanat, protagonista de Citadel of Solar Souls (repo CSS-Godot-Game, features/player/player.tscn).
// Las piezas y los huesos salen tal cual del Skeleton2D de Godot (coordenadas en píxeles, y hacia abajo);
// aquí se vuelven recortes planos con un poco de grosor, como un títere de papel dentro del 3D.
import * as THREE from "three";

// hueso: [padre, x, y] · el orden de PARTS es el orden de dibujo del juego (lo último queda al frente)
const BONES = {
  origen: [null, 20.0, 32.0],
  cintura: ["origen", 1.0, -5.0],
  torso: ["cintura", -4.0, -66.0],
  cabeza: ["torso", 14.0, -164.0],
  hemis: ["cabeza", -5.0, -164.0],
  piernaD: ["origen", -89.0, 17.0],
  piernaI: ["origen", 42.0, 14.0],
};
const PARTS = [
  [
    "cabeza",
    [
      ["#b3622e", [54.7, -36.7, 32.7, 7.5, -85.2, 2.1, -83.7, -101.4, 36.9, -111.9]],
      [
        "#eec89f",
        [
          36.9, -75.7, 28.7, -18.9, 1.3, -2.9, -42.2, -18.9, -49.7, -50.9, -42.2, -92.9, -15.7,
          -110.9, 25.1, -99.8,
        ],
      ],
      [
        "#da8536",
        [
          -85.2, 2.6, -86.2, -102.9, -37.9, -132.8, 5.2, -137.1, 36.8, -111.6, 54.9, -36.5, 36.8,
          -1.4, 36.8, -72.2, -8.1, -103.8, -37.9, -85.4, -57.4, -12.4, -64.5, -8.6,
        ],
      ],
      ["#242434", [-16.7, -67.9, 3.3, -67.9, 3.3, -57.9, -16.7, -57.9]],
      ["#242434", [17.3, -67.9, 31.3, -67.9, 31.3, -57.9, 17.3, -57.9]],
    ],
  ],
  [
    "torso",
    [
      ["#f0f0f0", [-49.0, -144.0, -65.0, -92.5, -12.0, 0.7, 10.0, 0.7, 64.0, -92.5, 48.0, -144.0]],
      [
        "#fafafa",
        [-40.0, -99.3, -40.0, -144.0, 48.0, -144.0, 64.0, -93.0, 39.5, -87.5, 9.5, -87.5],
      ],
      ["#b3622e", [25.5, -143.3, -2.0, -143.3, 9.5, -87.3, -2.0, 0.7, 10.0, 0.7, 39.0, -87.3]],
      ["#ffffce", [23.0, -96.0, 9.5, -87.5, 23.0, -77.0, 38.5, -87.5]],
    ],
  ],
  [
    "cintura",
    [
      ["#242434", [35.0, -40.0, 6.0, -66.0, -16.0, -66.0, -43.0, -40.2, 2.0, 3.5]],
      ["#3b3d54", [2.0, 3.5, -2.0, -66.0, 6.0, -66.0, 35.0, -40.0]],
    ],
  ],
  [
    "piernaI",
    [
      ["#1d1e2a", [43.5, -35.0, -31.0, 38.0, -5.0, 285.0]],
      ["#2e3042", [1.0, 6.5, 43.5, -35.0, 21.0, 114.5, -4.0, 111.0]],
      ["#2e3042", [-1.0, 135.0, 18.5, 130.5, -5.0, 285.0]],
    ],
  ],
  [
    "piernaD",
    [
      ["#212531", [48.0, -33.0, -32.0, 26.5, 2.5, 283.0]],
      ["#3b3d54", [-3.0, 104.0, 0.0, 2.5, 48.0, -33.0, 27.0, 113.0]],
      ["#3b3d54", [-3.0, 127.5, 25.5, 123.0, 2.5, 287.0]],
      ["#f6f4cb", [-10.0, 40.0, -23.0, 40.0, -21.0, 68.5, -9.0, 68.5]],
      ["#f6f4cb", [-17.5, 99.5, -20.5, 71.0, -9.0, 71.0, -8.0, 99.5]],
      ["#f6f4cb", [-8.0, 102.0, -17.5, 102.0, -14.5, 129.5, -6.5, 129.5]],
      ["#f6f4cb", [-6.5, 132.0, -14.5, 132.0, -12.5, 157.5, -5.5, 157.5]],
    ],
  ],
  [
    "hemis",
    [
      [
        "#eac435",
        [
          -1.2, -86.0, -31.9, -68.2, -31.9, -32.8, -1.2, -15.0, -1.2, -0.3, -44.0, -25.0, -44.0,
          -75.0, -1.2, -99.7, 42.6, -75.0, 42.6, -25.0, -0.7, 0.0, -1.2, -0.3, -1.2, -15.0, -1.2,
          -15.0, 29.5, -32.8, 29.5, -68.2, -1.2, -86.0, -1.2, -86.0, -1.2, -99.7, -0.7, -100.0,
        ],
      ],
      ["#eac435", [-0.7, -75.0, 21.0, -62.5, 21.0, -37.5, -0.7, -25.0, -22.3, -37.5, -22.3, -62.5]],
    ],
  ],
];
const FEET = 336; // y de la planta de los pies en el esqueleto original
const S = 1 / 640; // píxeles de Godot → unidades de Three (Xanat mide ~1.25 con Hemis)
const LAYER = 0.02; // separación entre capas de piezas

function darker(hex) {
  return new THREE.Color(hex).multiplyScalar(0.62);
}

/** Crea a Xanat con Hemis. Mira hacia +X, los pies en y = 0 y el frente hacia +Z. */
export function createXanat() {
  const g = new THREE.Group();
  g.name = "Xanat";
  const bones = {};
  for (const [name, [parent, x, y]] of Object.entries(BONES)) {
    const bone = new THREE.Group();
    bone.name = name;
    bone.position.set(x * S, -y * S, 0);
    bone.userData.rest = bone.position.clone();
    bones[name] = bone;
  }
  for (const [name, [parent]] of Object.entries(BONES))
    (parent ? bones[parent] : g).add(bones[name]);
  // El origen del esqueleto queda centrado y con los pies en el piso
  bones.origen.position.set(18 * S, (FEET - 32) * S, 0);
  bones.origen.userData.rest = bones.origen.position.clone();

  const materials = new Map();
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x0a0a12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const mat = (hex) => {
    if (!materials.has(hex))
      materials.set(hex, [
        new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide }),
        new THREE.MeshBasicMaterial({ color: darker(hex), side: THREE.DoubleSide }),
      ]);
    return materials.get(hex);
  };
  PARTS.forEach(([boneName, polys], layer) => {
    polys.forEach(([hex, flat], index) => {
      const shape = new THREE.Shape();
      for (let i = 0; i < flat.length; i += 2) {
        const x = flat[i] * S,
          y = -flat[i + 1] * S;
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      }
      shape.closePath();
      const depth = 0.012;
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: false,
        curveSegments: 1,
      });
      const mesh = new THREE.Mesh(geometry, mat(hex));
      // Cada pieza en su capa; dentro de la pieza, cada polígono un poco más al frente
      mesh.position.z = (layer - PARTS.length / 2) * LAYER + index * 0.0016;
      // Sombra de papel: la misma pieza en negro, detrás y desplazada; separa el blanco de Xanat de un fondo claro
      const paper = new THREE.Mesh(geometry, shadowMat);
      paper.position.set(0.014, -0.014, -0.03);
      mesh.add(paper);
      bones[boneName].add(mesh);
    });
  });
  return { g, bones, materials: [...materials.values()].flat().concat(shadowMat) };
}

function reset(r) {
  for (const bone of Object.values(r.bones)) {
    bone.position.copy(bone.userData.rest);
    bone.rotation.set(0, 0, 0);
  }
  r.g.position.y = 0;
}

/** Animaciones del juego (idle, run) más un salto con anticipación. t en segundos. */
export function animateXanat(r, mode, t, jumpK = -1) {
  reset(r);
  const b = r.bones;
  // Hemis flota y gira siempre sobre su eje: acción secundaria
  b.hemis.position.y += Math.sin(t * 2.4) * 0.025;
  b.hemis.rotation.y = t * 1.6;
  if (mode === "run") {
    // Ciclo del juego: cada pierna 0 → ±0.7 rad y la cintura rebota dos veces por ciclo
    const phase = t * Math.PI * 2 * 1.4;
    b.piernaD.rotation.z = Math.sin(phase) * 0.74;
    b.piernaI.rotation.z = -Math.sin(phase) * 0.8;
    b.cintura.position.y += Math.abs(Math.sin(phase)) * 10 * S;
    b.torso.rotation.z = -0.08;
    return;
  }
  if (mode === "jump" && jumpK >= 0) {
    // 0–0.22 se agacha (anticipación) · 0.22–0.85 en el aire con las piernas recogidas · después aterriza
    const crouch = jumpK < 0.22 ? jumpK / 0.22 : jumpK < 0.3 ? 1 - (jumpK - 0.22) / 0.08 : 0;
    const air = jumpK > 0.22 && jumpK < 0.85 ? (jumpK - 0.22) / 0.63 : -1;
    const land = jumpK >= 0.85 ? Math.sin(((jumpK - 0.85) / 0.15) * Math.PI) : 0;
    b.cintura.position.y -= (crouch * 55 + land * 25) * S;
    b.cabeza.position.y -= (crouch * 12 + land * 6) * S;
    if (air >= 0) {
      r.g.position.y = Math.sin(air * Math.PI) * 0.42;
      const tuck = Math.sin(Math.min(1, air * 1.4) * Math.PI * 0.5);
      b.piernaD.rotation.z = -tuck * 0.69;
      b.piernaI.rotation.z = -tuck * 0.65;
      b.cintura.position.y += 19 * S * tuck;
    }
    return;
  }
  // Idle del juego: la cintura sube y la cabeza baja, como una respiración
  const breath = (Math.sin(t * Math.PI * 2 * 0.7) + 1) / 2;
  b.cintura.position.y += breath * 7 * S;
  b.cabeza.position.y -= breath * 10 * S * 0.6;
}
