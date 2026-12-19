// @ts-nocheck
// Alex, el curandero de "Noche de Ánimas 3D" (repo Jonathan-Bello/Noche-de-animas-3D, commit 17b3512).
// Copiado del juego: rig base de src/chars3d.js + arte aprobado de src/alex-art.js. Solo se dejó al curandero
// y se quitaron las poses del juego (muerte, linterna, escondite) que el portafolio no usa.

import * as THREE from "three";

const CHARS = {
  curandero: {
    n: "Alex",
    rol: "El curandero",
    color: "#7ac08a",
    img: "rol_curandero",
    h: 170,
    skin: 0xd8a070,
    hair: { c: 0x1a1210, s: "wavy", streak: 0xb32234 },
    top: 0x7a1f2e,
    trim: 0xd8a03a,
    bottom: { c: 0x5a3a26 },
    shoe: 0x3a2214,
    acc: [
      ["vest", 0x0e3b44],
      ["shawl", 0x2e6a64, 0xe4c39a],
      ["glasses", 0xf0e2c0],
    ],
  },
};

// ---------- Kit de escultura de aristas duras ----------
// anillos: [y, rx, rz, dz, dx]. seg 5–8. a0 = ángulo del primer vértice (0 = arista al frente). arc < 2π deja la prenda abierta.
function loftGeo(rings, seg, o) {
  o = o || {};
  const a0 = o.a0 === undefined ? Math.PI / seg : o.a0,
    arc = o.arc || Math.PI * 2,
    closed = arc >= Math.PI * 2 - 1e-6,
    n = closed ? seg : seg + 1;
  const P = rings.map(([y, rx, rz, dz, dx], ri) => {
    const out = [];
    for (let k = 0; k < n; k++) {
      const a = a0 + (arc * k) / seg,
        pf = o.pleat && k % 2 ? 1 + o.pleat : 1;
      const jy =
        o.jag && ri === rings.length - 1 ? (k % 2 ? o.jag : -o.jag * 0.4) * (o.jagUp ? -1 : 1) : 0;
      out.push([Math.sin(a) * rx * pf + (dx || 0), y + jy, Math.cos(a) * rz * pf + (dz || 0)]);
    }
    return out;
  });
  const v = [];
  const tri = (a, b, c) => v.push(...a, ...b, ...c);
  for (let i = 0; i < P.length - 1; i++)
    for (let k = 0; k < seg; k++) {
      const k2 = closed ? (k + 1) % n : k + 1;
      const a = P[i][k],
        b = P[i][k2],
        c = P[i + 1][k2],
        d = P[i + 1][k];
      tri(a, b, c);
      tri(a, c, d);
    }
  const cap = (ring, y) => {
    const c = [0, y, 0];
    ring.forEach((p, k) => {
      if (!closed && k === ring.length - 1) return;
      c[0] += 0;
    });
    const cx = ring.reduce((s, p) => s + p[0], 0) / ring.length,
      cz = ring.reduce((s, p) => s + p[2], 0) / ring.length;
    for (let k = 0; k < seg; k++) {
      const k2 = closed ? (k + 1) % n : k + 1;
      if (k2 >= ring.length) break;
      tri([cx, y, cz], ring[k], ring[k2]);
    }
  };
  if (o.capB) cap(P[0], P[0][0][1]);
  if (o.capT) cap(P[P.length - 1], P[P.length - 1][0][1]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  geo.computeVertexNormals();
  return geo;
}
const prismGeo = (rt, rb, h, seg, o) =>
  loftGeo(
    [
      [0, rb, rb],
      [h, rt, rt],
    ],
    seg,
    Object.assign({ capB: true, capT: true }, o || {}),
  );
// caja en cuña: anchos abajo/arriba y fondo abajo/arriba
const wedgeGeo = (wb, wt, h, db, dt, o) =>
  loftGeo(
    [
      [0, (wb / 2) * 1.414, (db / 2) * 1.414],
      [h, (wt / 2) * 1.414, (dt / 2) * 1.414],
    ],
    4,
    Object.assign({ a0: Math.PI / 4, capB: true, capT: true }, o || {}),
  );
const gemGeo = (r, d) => {
  const g = new THREE.IcosahedronGeometry(r, d || 0);
  return g.index ? g.toNonIndexed() : g;
};
const octGeo = (r) => {
  const g = new THREE.OctahedronGeometry(r, 0);
  return g.index ? g.toNonIndexed() : g;
};
const ringGeo = (R, t, seg) => new THREE.TorusGeometry(R, t, 3, seg || 8);
function vecMat(hex, o) {
  o = o || {};
  const m = new THREE.MeshStandardMaterial({
    color: hex,
    flatShading: true,
    roughness: o.roughness === undefined ? 0.95 : o.roughness,
    metalness: o.metalness || 0,
    side: THREE.DoubleSide,
    transparent: !!o.transparent,
    opacity: o.opacity === undefined ? 1 : o.opacity,
    emissive: o.emissive || 0x000000,
    emissiveIntensity: o.emissiveIntensity === undefined ? 1 : o.emissiveIntensity,
    depthWrite: o.depthWrite === undefined ? true : o.depthWrite,
  });
  return m;
}
function makeBaseCharacter(id) {
  const S = CHARS[id] || CHARS.ines,
    b = S.build || 1,
    k = (S.h || 170) / 170,
    mats = [];
  const M = {};
  const L = (c, o) => {
    const key = c + (o ? JSON.stringify(o) : "");
    if (M[key]) return M[key];
    const m = vecMat(c, o);
    m.userData = { c, e: 0 };
    mats.push(m);
    M[key] = m;
    return m;
  };
  const mesh = (geo, mat, parent, x, y, z, rx, ry, rz) => {
    const o = new THREE.Mesh(geo, mat);
    o.position.set(x || 0, y || 0, z || 0);
    if (rx || ry || rz) o.rotation.set(rx || 0, ry || 0, rz || 0);
    o.castShadow = true;
    o.receiveShadow = true;
    parent.add(o);
    return o;
  };
  const grp = (parent, x, y, z) => {
    const o = new THREE.Group();
    o.position.set(x || 0, y || 0, z || 0);
    parent.add(o);
    return o;
  };
  const fem = !!S.fem,
    skinC = S.skin,
    skin = L(skinC),
    face = L(S.face || skinC),
    top = L(S.top),
    pantsM = L(S.bottom.c),
    shoe = L(S.shoe || 0x3a2214),
    hairM = L(S.hair.c),
    dark = L(0x141010);
  const g = new THREE.Group(),
    root = grp(g);
  root.scale.setScalar(k);
  const body = grp(root),
    hipY = 0.9,
    hips = grp(body, 0, hipY, 0);
  const has = (kind) => S.acc.some((a) => a[0] === kind);
  // ---- piernas: muslo y espinilla ahusados, bota en cuña ----
  const legs = [1, -1].map((sd) => {
    const p = grp(hips, sd * 0.085 * b, -0.03, 0);
    mesh(
      loftGeo(
        [
          [0, 0.078 * b, 0.08 * b],
          [-0.2, 0.07 * b, 0.072 * b],
          [-0.41, 0.052, 0.056],
        ],
        6,
        { capT: true },
      ),
      pantsM,
      p,
    );
    const kn = grp(p, 0, -0.41, 0);
    mesh(
      loftGeo(
        [
          [0.01, 0.054, 0.058],
          [-0.16, 0.05, 0.056, 0.006],
          [-0.38, 0.038, 0.042],
        ],
        6,
      ),
      pantsM,
      kn,
    );
    mesh(
      loftGeo(
        [
          [-0.3, 0.046, 0.05],
          [-0.42, 0.046, 0.05],
        ],
        6,
      ),
      shoe,
      kn,
    ); // caña de la bota
    const foot = mesh(
      loftGeo(
        [
          [0, 0.052, 0.07, 0.03],
          [0.055, 0.05, 0.075, 0.035],
          [0.075, 0.042, 0.05, 0.0],
        ],
        6,
        { capB: true, capT: true, a0: Math.PI / 6 },
      ),
      shoe,
      kn,
      0,
      -0.47,
      0.02,
    );
    foot.scale.set(1, 1, 1.25);
    p.userData.knee = kn;
    return p;
  });
  // cadera
  if (!S.bottom.skirt)
    mesh(
      loftGeo(
        [
          [0.04, 0.15 * b, 0.105 * b],
          [-0.06, 0.165 * b, 0.11 * b],
          [-0.13, 0.15 * b, 0.1 * b],
        ],
        8,
        { capB: true, capT: true },
      ),
      pantsM,
      hips,
    );
  else {
    const len = S.bottom.skirt;
    mesh(
      loftGeo(
        [
          [0.05, 0.145 * b, 0.105 * b],
          [-0.08, 0.2 * b, 0.16 * b],
          [-len * 0.55, 0.27 * b, 0.23 * b],
          [-len, 0.31 * b, 0.28 * b],
        ],
        10,
        { pleat: 0.09, jag: 0.012 },
      ),
      L(S.bottom.c),
      hips,
    );
    mesh(
      loftGeo(
        [
          [-len + 0.1, 0.285 * b, 0.255 * b],
          [-len + 0.06, 0.3 * b, 0.27 * b],
        ],
        10,
        { pleat: 0.09 },
      ),
      L(S.trim || S.bottom.c),
      hips,
    );
  }
  // ---- torso: pecho trapezoidal, cintura estrecha ----
  const torso = grp(hips, 0, 0, 0),
    ch = fem ? 0.165 : 0.175;
  mesh(
    loftGeo(
      [
        [-0.02, 0.15 * b, 0.1 * b],
        [0.12, (fem ? 0.13 : 0.145) * b, 0.095 * b],
        [0.27, ch * b, 0.115 * b, 0.01],
        [0.4, 0.19 * b, 0.105 * b],
        [0.47, 0.12 * b, 0.085 * b],
        [0.52, 0.06, 0.055],
      ],
      8,
      { capB: true },
    ),
    top,
    torso,
  );
  if (S.trim && !has("hood") && !has("overalls"))
    mesh(
      loftGeo(
        [
          [0.44, 0.13 * b, 0.092 * b, 0.004],
          [0.4, 0.17 * b, 0.112 * b, 0.004],
        ],
        8,
        { a0: -Math.PI * 0.32, arc: Math.PI * 0.64 },
      ),
      L(S.trim),
      torso,
    ); // bordado del pecho
  // ---- cabeza escultórica sin rasgos ----
  const head = grp(torso, 0, 0.5, 0);
  mesh(prismGeo(0.045, 0.05, 0.1, 6), skin, head, 0, -0.02, 0);
  const skull = mesh(
    loftGeo(
      [
        [0.04, 0.03, 0.03, 0.035],
        [0.065, 0.06, 0.055, 0.032],
        [0.1, 0.082, 0.086, 0.014],
        [0.155, 0.094, 0.102, 0.004],
        [0.205, 0.096, 0.104],
        [0.25, 0.078, 0.088, -0.006],
        [0.272, 0.03, 0.036, -0.01],
      ],
      8,
      { a0: 0, capB: true, capT: true },
    ),
    face,
    head,
  );
  skull.scale.set(fem ? 0.95 : 1, 1, 1);
  mesh(wedgeGeo(0.014, 0.004, 0.05, 0.02, 0.008), face, head, 0, 0.125, 0.104, -0.18); // puente nasal
  [-1, 1].forEach((sd) =>
    mesh(
      wedgeGeo(0.012, 0.012, 0.045, 0.03, 0.02),
      skin,
      head,
      sd * 0.095,
      0.13,
      -0.005,
      0,
      0,
      sd * 0.12,
    ),
  ); // orejas
  // ---- cabello en masas grandes ----
  const hair = grp(head, 0, 0, 0),
    hs = S.hair.s,
    hc = S.hair;
  const capRings = [
    [0.17, 0.104, 0.11, 0.002],
    [0.215, 0.106, 0.114],
    [0.26, 0.088, 0.098, -0.008],
    [0.292, 0.035, 0.04, -0.012],
  ];
  const vol = hs === "curly" ? 1.14 : hs === "wavy" ? 1.08 : 1.03;
  mesh(
    loftGeo(
      capRings.map(([y, rx, rz, dz]) => [y + (vol - 1) * 0.12, rx * vol, rz * vol, dz]),
      8,
      { capT: true, a0: 0 },
    ),
    hairM,
    hair,
  );
  const backLow = hs === "short" ? 0.1 : hs === "curly" ? 0.08 : hc.bob ? 0.02 : 0.06;
  mesh(
    loftGeo(
      [
        [backLow, 0.098 * vol, 0.1 * vol, -0.012],
        [0.15, 0.108 * vol, 0.112 * vol, -0.006],
        [0.21, 0.108 * vol, 0.114 * vol],
      ],
      8,
      { a0: Math.PI * 0.42, arc: Math.PI * 1.16, jag: hs === "short" ? 0 : 0.018, jagUp: false },
    ),
    hairM,
    hair,
  );
  if (hc.fringe)
    mesh(wedgeGeo(0.15, 0.17, 0.045, 0.03, 0.05), hairM, hair, 0.015, 0.225, 0.085, 0.45, 0, -0.08); // flequillo
  if (hs === "wavy") {
    mesh(gemGeo(0.062), hairM, hair, 0.04, 0.262, 0.05).scale.set(1.35, 0.6, 1);
    mesh(gemGeo(0.058), hairM, hair, -0.05, 0.268, 0.0).scale.set(1.3, 0.55, 1.2);
    if (hc.bob)
      [-1, 1].forEach((sd) =>
        mesh(gemGeo(0.07), hairM, hair, sd * 0.09, 0.09, -0.02).scale.set(0.7, 1.2, 1.1),
      );
  }
  if (hs === "curly")
    [
      [0.06, 0.27, 0.05],
      [-0.05, 0.275, 0.04],
      [0.09, 0.21, -0.05],
      [-0.09, 0.21, -0.05],
      [0, 0.285, -0.05],
      [0, 0.19, -0.1],
      [0.1, 0.15, -0.0],
      [-0.1, 0.15, -0.0],
    ].forEach(([x, y, z], j) =>
      mesh(gemGeo(0.05 + (j % 3) * 0.007), hairM, hair, x, y, z).scale.set(1.1, 0.85, 1.1),
    );
  if (hs === "braid") {
    const grey = hc.grey ? L(hc.grey) : hairM;
    for (let j = 0; j < 9; j++) {
      const m = mesh(
        octGeo(0.05 - j * 0.0025),
        j % 2 && hc.grey ? grey : hairM,
        hair,
        0,
        0.07 - (j * (hc.len || 0.4)) / 8,
        -0.112 - j * 0.006,
      );
      m.scale.set(1, 1.4, 0.8);
      m.rotation.y = j % 2 ? 0.4 : -0.4;
    }
  }
  if (hc.grey && hs !== "braid")
    mesh(wedgeGeo(0.05, 0.03, 0.06, 0.02, 0.01), L(hc.grey), hair, 0.09, 0.15, 0.02, 0, 0, -0.15);
  if (hc.streak) {
    const st = L(hc.streak);
    mesh(wedgeGeo(0.045, 0.03, 0.09, 0.016, 0.01), st, hair, 0.075, 0.17, 0.075, 0.2, 0, -0.35);
    mesh(wedgeGeo(0.05, 0.03, 0.1, 0.016, 0.01), st, hair, -0.05, 0.1, -0.112, -0.15);
  }
  // ---- brazos con codo y mano en mitón ----
  const sleeve =
    has("coat") || has("jacket")
      ? L((S.acc.find((a) => ["coat", "jacket"].includes(a[0])) || [])[1])
      : top;
  const arms = [1, -1].map((sd) => {
    const p = grp(torso, sd * 0.2 * b, 0.42, 0);
    p.rotation.z = sd * 0.07;
    if (!has("poncho")) mesh(gemGeo(0.054 * b), sleeve, p, 0, -0.03, 0);
    mesh(
      loftGeo(
        [
          [0, 0.058 * b, 0.058 * b],
          [-0.14, 0.052 * b, 0.05 * b],
          [-0.27, 0.044, 0.044],
        ],
        6,
      ),
      sleeve,
      p,
    );
    const el = grp(p, 0, -0.27, 0);
    mesh(
      loftGeo(
        [
          [0.01, 0.045, 0.045],
          [-0.12, 0.042, 0.04, 0.006],
          [-0.21, 0.034, 0.032],
        ],
        6,
        { capB: true },
      ),
      sleeve,
      el,
    );
    if (S.trim && sleeve === top)
      mesh(
        loftGeo(
          [
            [-0.17, 0.04, 0.038],
            [-0.2, 0.036, 0.034],
          ],
          6,
        ),
        L(S.trim),
        el,
      );
    mesh(wedgeGeo(0.06, 0.055, 0.075, 0.03, 0.026), skin, el, 0, -0.29, 0.004); // palma
    mesh(wedgeGeo(0.055, 0.03, 0.05, 0.026, 0.018), skin, el, 0, -0.335, 0.008, 0.25); // dedos
    mesh(
      wedgeGeo(0.018, 0.012, 0.045, 0.018, 0.012),
      skin,
      el,
      -sd * 0.032,
      -0.27,
      0.018,
      0.3,
      0,
      -sd * 0.5,
    ); // pulgar
    p.userData.elbow = el;
    return p;
  });
  const armL = arms[0],
    armR = arms[1];
  const handL = grp(armL.userData.elbow, 0, -0.3, 0.03),
    handR = grp(armR.userData.elbow, 0, -0.29, 0.02);
  mesh(
    prismGeo(0.024, 0.026, 0.15, 6),
    L(0x3a3a3a, { metalness: 0.2, roughness: 0.9 }),
    handR,
    0,
    0,
    -0.03,
    Math.PI / 2,
  );
  mesh(
    prismGeo(0.036, 0.028, 0.035, 6),
    L(0x5a5a5a, { metalness: 0.2, roughness: 0.9 }),
    handR,
    0,
    0,
    0.115,
    Math.PI / 2,
  );
  const lamp = mesh(
    octGeo(0.028),
    new THREE.MeshBasicMaterial({ color: 0xffe6a0 }),
    handR,
    0,
    0,
    0.155,
  );
  // ---- capas de ropa y accesorios ----
  const acc = grp(torso, 0, 0, 0),
    T = (r) => r * b;
  for (const [kind, c, c2] of S.acc) {
    const m = c !== undefined ? L(c) : null;
    switch (kind) {
      case "vest":
        mesh(
          loftGeo(
            [
              [0.0, T(0.162), T(0.112)],
              [0.14, T(0.15), T(0.106)],
              [0.27, T(0.18), T(0.125), 0.01],
              [0.4, T(0.2), T(0.115)],
              [0.46, T(0.13), T(0.094)],
            ],
            8,
            { a0: 0.34, arc: Math.PI * 2 - 0.68, jag: 0.012 },
          ),
          m,
          acc,
        );
        if (c2)
          [-1, 1].forEach((sd) =>
            mesh(wedgeGeo(0.05, 0.05, 0.05, 0.012, 0.012), L(c2), acc, sd * 0.08, 0.2, T(0.122)),
          );
        break;
      case "jacket":
        mesh(
          loftGeo(
            [
              [-0.2, T(0.2), T(0.15)],
              [0.0, T(0.172), T(0.122)],
              [0.27, T(0.186), T(0.13), 0.01],
              [0.4, T(0.206), T(0.12)],
              [0.47, T(0.135), T(0.1)],
            ],
            8,
            { a0: 0.4, arc: Math.PI * 2 - 0.8, jag: 0.015 },
          ),
          m,
          acc,
        );
        [-1, 1].forEach((sd) =>
          mesh(
            wedgeGeo(0.07, 0.04, 0.16, 0.012, 0.012),
            m,
            acc,
            sd * 0.06,
            0.32,
            T(0.13),
            -0.2,
            0,
            sd * -0.3,
          ),
        );
        break;
      case "coat":
        mesh(
          loftGeo(
            [
              [-0.56, T(0.27), T(0.22)],
              [-0.2, T(0.22), T(0.16)],
              [0.05, T(0.18), T(0.13)],
              [0.27, T(0.19), T(0.135), 0.01],
              [0.4, T(0.21), T(0.124)],
              [0.47, T(0.14), T(0.102)],
            ],
            8,
            { a0: 0.36, arc: Math.PI * 2 - 0.72, pleat: 0.03, jag: 0.02 },
          ),
          m,
          acc,
        );
        [-1, 1].forEach((sd) =>
          mesh(
            wedgeGeo(0.08, 0.05, 0.2, 0.014, 0.014),
            L(c2 || c),
            acc,
            sd * 0.07,
            0.3,
            T(0.135),
            -0.18,
            0,
            sd * -0.32,
          ),
        );
        mesh(
          loftGeo(
            [
              [0.47, T(0.15), T(0.11)],
              [0.52, T(0.11), T(0.09)],
            ],
            8,
            { a0: Math.PI * 0.5, arc: Math.PI },
          ),
          m,
          acc,
        );
        break; // cuello alzado
      case "hood":
        mesh(
          loftGeo(
            [
              [0.42, T(0.12), T(0.1), -0.06],
              [0.5, T(0.15), T(0.12), -0.09],
              [0.6, T(0.12), T(0.1), -0.11],
              [0.66, 0.05, 0.05, -0.12],
            ],
            7,
            { a0: Math.PI * 0.55, arc: Math.PI * 0.9, capT: true },
          ),
          m,
          acc,
        );
        [-1, 1].forEach((sd) =>
          mesh(
            prismGeo(0.006, 0.006, 0.16, 4),
            L(S.trim || 0xf0e2c0),
            acc,
            sd * 0.045,
            0.29,
            T(0.112),
          ),
        );
        mesh(wedgeGeo(0.2, 0.22, 0.1, 0.02, 0.02), m, acc, 0, 0.1, T(0.1));
        mesh(
          loftGeo(
            [
              [0.0, T(0.155), T(0.108)],
              [0.03, T(0.155), T(0.108)],
            ],
            8,
          ),
          L(S.trim || 0xf0e2c0),
          acc,
        );
        break;
      case "poncho": {
        const P = [
          [0.53, 0.075, 0.075],
          [0.49, T(0.2), T(0.17)],
          [0.3, T(0.31), T(0.26)],
          [-0.16, T(0.35), T(0.3)],
        ];
        mesh(loftGeo(P, 4, { a0: 0 }), m, acc);
        mesh(
          loftGeo(
            [
              [-0.04, T(0.342), T(0.292)],
              [-0.08, T(0.345), T(0.295)],
            ],
            4,
            { a0: 0 },
          ),
          L(c2),
          acc,
        );
        mesh(
          loftGeo(
            [
              [0.22, T(0.282), T(0.236)],
              [0.19, T(0.29), T(0.245)],
            ],
            4,
            { a0: 0 },
          ),
          L(c2),
          acc,
        );
        mesh(
          loftGeo(
            [
              [-0.16, T(0.35), T(0.3)],
              [-0.23, T(0.353), T(0.303)],
            ],
            24,
            { a0: 0, jag: 0.03 },
          ),
          L(c2),
          acc,
        );
        break;
      } // flecos en zigzag
      case "rebozo":
        mesh(
          loftGeo(
            [
              [0.52, 0.075, 0.07],
              [0.48, T(0.17), T(0.13)],
              [0.38, T(0.225), T(0.16)],
              [0.2, T(0.25), T(0.18)],
            ],
            8,
            { jag: 0.02 },
          ),
          m,
          acc,
        );
        mesh(wedgeGeo(0.12, 0.1, 0.5, 0.025, 0.025), m, acc, T(0.12), -0.24, T(0.14), 0, 0, 0.08);
        mesh(
          wedgeGeo(0.12, 0.1, 0.42, 0.025, 0.025),
          m,
          acc,
          T(-0.05),
          -0.16,
          T(-0.17),
          0,
          0,
          -0.06,
        );
        if (c2) {
          mesh(
            loftGeo(
              [
                [0.23, T(0.247), T(0.178)],
                [0.2, T(0.252), T(0.182)],
              ],
              8,
            ),
            L(c2),
            acc,
          );
          mesh(
            wedgeGeo(0.124, 0.124, 0.04, 0.028, 0.028),
            L(c2),
            acc,
            T(0.12),
            -0.24,
            T(0.14),
            0,
            0,
            0.08,
          );
          mesh(
            loftGeo(
              [
                [-0.24, 0.07, 0.016],
                [-0.29, 0.07, 0.016],
              ],
              12,
              { jag: 0.025 },
            ),
            L(c2),
            acc,
          ).position.set(T(0.12), 0, T(0.14));
        }
        break;
      case "shawl":
        mesh(gemGeo(0.085), m, acc, T(0.15), 0.42, 0).scale.set(1, 0.55, 1.6);
        mesh(wedgeGeo(0.12, 0.13, 0.42, 0.026, 0.026), m, acc, T(0.1), 0.02, T(0.125), 0, 0, 0.12);
        mesh(wedgeGeo(0.12, 0.13, 0.42, 0.026, 0.026), m, acc, T(0.1), 0.02, T(-0.125), 0, 0, 0.12);
        if (c2)
          [1, -1].forEach((sd) => {
            mesh(
              wedgeGeo(0.124, 0.124, 0.035, 0.028, 0.028),
              L(c2),
              acc,
              T(0.1),
              0.06,
              sd * T(0.126),
              0,
              0,
              0.12,
            );
            mesh(
              loftGeo(
                [
                  [0, 0.062, 0.014],
                  [-0.05, 0.062, 0.014],
                ],
                10,
                { jag: 0.022 },
              ),
              L(c2),
              acc,
            ).position.set(T(0.1), 0.02, sd * T(0.126));
          });
        break;
      case "scarf":
        mesh(
          loftGeo(
            [
              [0.44, 0.1, 0.085],
              [0.5, 0.09, 0.08],
            ],
            8,
          ),
          m,
          acc,
        );
        mesh(wedgeGeo(0.07, 0.06, 0.26, 0.02, 0.02), m, acc, 0.05, 0.18, T(0.135), 0.1, 0, 0.1);
        mesh(wedgeGeo(0.065, 0.055, 0.2, 0.02, 0.02), m, acc, -0.01, 0.24, T(0.14), 0.1, 0, -0.12);
        break;
      case "bandana":
        mesh(
          loftGeo(
            [
              [0.46, 0.075, 0.068],
              [0.5, 0.068, 0.062],
            ],
            8,
          ),
          m,
          acc,
        );
        mesh(new THREE.ConeGeometry(0.075, 0.12, 3), m, acc, 0, 0.4, T(0.1), Math.PI + 0.3, 0, 0);
        break;
      case "overalls":
        mesh(
          loftGeo(
            [
              [-0.02, T(0.156), T(0.108)],
              [0.13, T(0.15), T(0.104)],
            ],
            8,
          ),
          m,
          acc,
        );
        mesh(wedgeGeo(T(0.22), T(0.2), 0.2, 0.02, 0.02), m, acc, 0, 0.12, T(0.1));
        [1, -1].forEach((sd) => {
          mesh(wedgeGeo(0.035, 0.035, 0.34, 0.012, 0.012), m, acc, sd * 0.075, 0.2, T(0.112), 0.1);
          mesh(
            wedgeGeo(0.035, 0.035, 0.34, 0.012, 0.012),
            m,
            acc,
            sd * 0.06,
            0.16,
            T(-0.108),
            -0.12,
            0,
            sd * 0.25,
          );
          mesh(octGeo(0.014), L(0xd8b030, { metalness: 0.25 }), acc, sd * 0.075, 0.32, T(0.122));
        });
        mesh(wedgeGeo(0.08, 0.08, 0.06, 0.03, 0.03), L(0x8a5228), acc, 0, 0.16, T(0.12));
        break;
      case "satchel": {
        const pon = has("poncho"),
          bx = pon ? T(-0.2) : T(-0.21),
          by = pon ? -0.42 : -0.12,
          bz = pon ? 0.1 : 0.02;
        mesh(wedgeGeo(0.16, 0.15, 0.17, 0.06, 0.05), m, acc, bx, by, bz, 0, Math.PI / 2);
        mesh(
          wedgeGeo(0.165, 0.16, 0.07, 0.064, 0.062),
          L(c),
          acc,
          bx - 0.005,
          by + 0.12,
          bz,
          0,
          Math.PI / 2,
        ).rotation.z = 0.08;
        if (!pon) {
          const zo = has("coat") ? T(0.15) : T(0.128);
          [1, -1].forEach((sd) =>
            mesh(
              wedgeGeo(0.03, 0.03, 0.66, 0.01, 0.01),
              m,
              acc,
              T(-0.2),
              -0.04,
              sd * zo,
              0,
              0,
              -0.6,
            ),
          );
        }
        break;
      }
      case "rosary":
        mesh(ringGeo(0.07, 0.006, 10), m, acc, 0, 0.35, T(0.1), 0.45);
        mesh(wedgeGeo(0.014, 0.014, 0.05, 0.008, 0.008), m, acc, 0, 0.25, T(0.122));
        mesh(wedgeGeo(0.034, 0.034, 0.012, 0.008, 0.008), m, acc, 0, 0.283, T(0.122));
        break;
      case "hat":
        mesh(
          loftGeo(
            [
              [0.255, 0.3, 0.3],
              [0.262, 0.3, 0.3],
              [0.262, 0.12, 0.12],
            ],
            8,
            { a0: 0, capB: true },
          ),
          m,
          head,
        );
        mesh(
          loftGeo(
            [
              [0.26, 0.118, 0.12],
              [0.35, 0.105, 0.11],
              [0.385, 0.06, 0.07],
            ],
            8,
            { capT: true },
          ),
          m,
          head,
        );
        mesh(
          loftGeo(
            [
              [0.265, 0.121, 0.123],
              [0.29, 0.119, 0.121],
            ],
            8,
          ),
          dark,
          head,
        );
        break;
      case "glasses": {
        const gm = L(c || 0x101010);
        [-1, 1].forEach((sd) => {
          const r = mesh(ringGeo(0.028, 0.005, 6), gm, head, sd * 0.042, 0.155, 0.098);
          r.rotation.z = Math.PI / 6;
          mesh(
            wedgeGeo(0.005, 0.005, 0.09, 0.005, 0.005),
            gm,
            head,
            sd * 0.09,
            0.155,
            0.05,
            Math.PI / 2,
          );
        });
        mesh(wedgeGeo(0.026, 0.026, 0.005, 0.005, 0.005), gm, head, 0, 0.158, 0.106);
        break;
      }
      case "earrings":
        [-1, 1].forEach((sd) =>
          mesh(octGeo(0.014), L(0xd8a020, { metalness: 0.25 }), head, sd * 0.1, 0.09, 0.0),
        );
        break;
      case "flower":
        for (let j = 0; j < 5; j++) {
          const a = (j / 5) * Math.PI * 2;
          mesh(
            octGeo(0.024),
            m,
            head,
            -0.085 + Math.cos(a) * 0.026,
            0.25 + Math.sin(a) * 0.026,
            0.06,
          );
        }
        mesh(octGeo(0.015), L(0xf2c84e), head, -0.085, 0.25, 0.07);
        break;
      case "beard":
        mesh(
          loftGeo(
            [
              [0.04, 0.035, 0.03, 0.062],
              [0.075, 0.075, 0.07, 0.036],
              [0.11, 0.09, 0.08, 0.022],
            ],
            6,
            { a0: -Math.PI * 0.5, arc: Math.PI, capB: true },
          ),
          m,
          head,
        );
        break;
      case "mustache":
        mesh(wedgeGeo(0.08, 0.05, 0.022, 0.018, 0.012), m, head, 0, 0.088, 0.1, 0.25);
        break;
      case "facepaint": {
        const blk = L(0x141010),
          red = L(0x8c1e2a);
        [-1, 1].forEach((sd) => {
          const p = mesh(octGeo(0.03), red, head, sd * 0.042, 0.158, 0.088);
          p.scale.set(1.1, 0.8, 0.35);
        });
        mesh(octGeo(0.014), blk, head, 0, 0.12, 0.112).scale.set(1, 0.8, 0.5);
        mesh(wedgeGeo(0.08, 0.08, 0.006, 0.004, 0.004), blk, head, 0, 0.085, 0.1);
        break;
      }
    }
  }
  if (!S.acc.some((a) => ["coat", "poncho", "hood", "jacket", "rebozo", "scarf"].includes(a[0])))
    [-1, 1].forEach((sd) =>
      mesh(
        wedgeGeo(0.06, 0.03, 0.05, 0.012, 0.012),
        top,
        acc,
        sd * 0.04,
        0.47,
        T(0.07),
        -0.6,
        0,
        sd * 0.5,
      ),
    ); // cuello de camisa
  const spirit = mesh(
    gemGeo(0.5, 1),
    new THREE.MeshBasicMaterial({
      color: 0x9ad0ff,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    }),
    g,
    0,
    0.95,
    0,
  );
  spirit.scale.y = 1.6;
  spirit.visible = false;
  spirit.castShadow = false;
  const characterRig = {
    id,
    g,
    root,
    body,
    hips,
    hipY,
    torso,
    head,
    hair,
    armL,
    armR,
    legL: legs[0],
    legR: legs[1],
    hand: handL,
    handR,
    lamp,
    acc,
    spirit,
    mats,
    handKind: null,
    ph: 0,
    prev: null,
    speed: 0,
    seed: Math.random() * 10,
    t: { dip: -9, use: -9, throw: -9, death: -1 },
    ghostly: 0,
    scaleK: k,
  };
  return NDAAlexArt.refine(characterRig);
}

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (p) => p * p * (3 - 2 * p);

// Arte aprobado de Alex / El Curandero. Ashen como referencia principal de abstracción.
// Se aplica al rig original; no modifica animateCharacter ni los demás personajes.
const NDAAlexArt = (() => {
  // Neo-Retro Vector Sculpture v04. Centimeters are modeled in meters, Y up, +Z front.
  const MODEL_HEIGHT = 1.7,
    HEAD_UNIT = MODEL_HEIGHT / 6.5;
  const palette = {
    skin: "#D8A070",
    hair: "#1A1210",
    red: "#B32234",
    wine: "#7A1F2E",
    teal: "#0E3B44",
    cream: "#E4C39A",
    brown: "#594035",
    boots: "#372C2C",
    trim: "#B77E49",
  };
  function createVectorSculptureMaterial(hexColor, options = {}) {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(hexColor),
      flatShading: true,
      roughness: options.roughness ?? 1,
      metalness: 0,
      side: options.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
      transparent: options.transparent ?? false,
      opacity: options.opacity ?? 1,
      emissive: new THREE.Color(0),
      emissiveIntensity: 0,
    });
  }
  const mats = Object.fromEntries(
    Object.entries(palette).map(([name, c]) => {
      const m = createVectorSculptureMaterial(c);
      m.name = name;
      return [name, m];
    }),
  );
  function finalizeHardEdgedGeometry(g) {
    const out = g.index ? g.toNonIndexed() : g;
    out.computeVertexNormals();
    return out;
  }
  function mesh(parent, name, g, mat) {
    const m = new THREE.Mesh(
      finalizeHardEdgedGeometry(g),
      typeof mat === "string" ? mats[mat] : mat,
    );
    m.name = name;
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function geo(v, ix) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v.flat(), 3));
    g.setIndex(ix);
    return g;
  }
  function group(parent, name, pivot = [0, 0, 0]) {
    const g = new THREE.Group();
    g.name = name;
    g.position.set(...pivot);
    g.userData.pivot = "anatomical_or_garment_anchor";
    parent.add(g);
    return g;
  }
  function ringVertices(rows, angles, inner = 0) {
    const v = [];
    for (const r of rows)
      for (const a of angles)
        v.push([r.x + Math.sin(a) * (r.w - inner), r.y, (r.z || 0) + Math.cos(a) * (r.d - inner)]);
    return v;
  }
  function solid(parent, name, rows, mat, n = 8) {
    const angles = Array.from(
      {
        length: n,
      },
      (_, i) => (i * 2 * Math.PI) / n,
    );
    const v = ringVertices(rows, angles),
      ix = [];
    for (let k = 0; k < rows.length - 1; k++)
      for (let j = 0; j < n; j++) {
        const a = k * n + j,
          b = k * n + ((j + 1) % n),
          c = a + n,
          d = b + n;
        ix.push(a, b, c, b, d, c);
      }
    for (let j = 1; j < n - 1; j++) {
      ix.push(0, j + 1, j);
      const a = (rows.length - 1) * n;
      ix.push(a, a + j, a + j + 1);
    }
    return mesh(parent, name, geo(v, ix), mat);
  }
  function shell(parent, name, rows, mat, n = 8, t = 0.02, angles = null, cutArmpits = false) {
    angles = angles || Array.from({ length: n }, (_, i) => (i * 2 * Math.PI) / n);
    n = angles.length;
    const open = angles[0] !== 0,
      edgeCount = open ? n - 1 : n;
    const outer = ringVertices(rows, angles),
      inner = ringVertices(rows, angles, t),
      N = outer.length,
      v = [...outer, ...inner],
      ix = [],
      edges = new Map();
    function edge(a, b) {
      const key = Math.min(a, b) + ":" + Math.max(a, b);
      const old = edges.get(key);
      if (old) old.count++;
      else edges.set(key, { a, b, count: 1 });
    }
    for (let k = 0; k < rows.length - 1; k++)
      for (let j = 0; j < edgeCount; j++) {
        if (cutArmpits && k >= 2 && (j === 1 || j === 5)) continue;
        const p = k * n + j,
          q = k * n + ((j + 1) % n),
          r = p + n,
          s = q + n;
        ix.push(p, q, r, q, s, r, p + N, r + N, q + N, q + N, r + N, s + N);
        edge(p, q);
        edge(q, s);
        edge(s, r);
        edge(r, p);
      }
    // Close every exposed boundary, including the new armholes, with a real thickness rim.
    for (const { a, b, count } of edges.values())
      if (count === 1) ix.push(a, a + N, b, b, a + N, b + N);
    const m = mesh(parent, name, geo(v, ix), mat);
    m.userData.thicknessMeters = t;
    m.userData.armholes = cutArmpits;
    return m;
  }
  function polygon(parent, name, points, t, mat, z = 0, holes = [], frontSurface = null) {
    const s = new THREE.Shape();
    s.moveTo(...points[0]);
    points.slice(1).forEach((p) => s.lineTo(...p));
    s.closePath();
    for (const hp of holes) {
      const h = new THREE.Path();
      h.moveTo(...hp[0]);
      hp.slice(1).forEach((p) => h.lineTo(...p));
      h.closePath();
      s.holes.push(h);
    }
    const g = new THREE.ExtrudeGeometry(s, {
      depth: t,
      steps: 1,
      bevelEnabled: false,
      curveSegments: 1,
    });
    if (frontSurface) {
      const a = g.attributes.position;
      for (let i = 0; i < a.count; i++)
        a.setZ(i, frontSurface(a.getX(i), a.getY(i)) - t + a.getZ(i));
    }
    const m = mesh(parent, name, g, mat);
    m.position.z = z;
    m.userData.thicknessMeters = t;
    return m;
  }
  function wedge(parent, name, corners, mat) {
    return mesh(
      parent,
      name,
      geo(
        corners,
        [
          0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6,
          3, 0, 4, 3, 4, 7,
        ],
      ),
      mat,
    );
  }
  function flower(parent, name, x, y, z, r, mat) {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6,
        rr = i % 2 ? r * 0.43 : r;
      p.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
    }
    return polygon(parent, name, p, 0.005, mat, z);
  }

  function refine(r) {
    // Everything is local to the repository's existing torso/head. Joint heights stay untouched.
    const shirtOld = r.torso.children.find((o) => o.isMesh);
    if (shirtOld) r.torso.remove(shirtOld);
    r.acc.clear();
    r.hair.clear();
    r.torso.children
      .filter((o) => o.isMesh && o.material?.color?.getHex() === 0xd8a03a)
      .forEach((o) => r.torso.remove(o));
    const oldFrames = r.head.children.filter(
      (o) => o.isMesh && o.material?.color?.getHex() === 0xf0e2c0,
    );
    oldFrames.forEach((o) => r.head.remove(o));
    const costume = group(r.acc, "alex_ropa_revisada");
    // Replace the original separate shoulder lump and upper sleeve with one continuous garment.
    // Elbow groups, rotations, forearms and hands stay exactly where the existing animation expects.
    for (const arm of [r.armL, r.armR]) {
      arm.children.filter((o) => o.isMesh).forEach((o) => arm.remove(o));
      solid(
        arm,
        "manga_hombro_continua",
        [
          { x: 0, y: 0.025, w: 0.046, d: 0.046 },
          { x: 0, y: -0.035, w: 0.061, d: 0.06 },
          { x: 0, y: -0.14, w: 0.052, d: 0.05 },
          { x: 0, y: -0.27, w: 0.044, d: 0.044 },
        ],
        "wine",
        6,
      );
    }

    shell(
      costume,
      "camisa_ahusada_con_espesor",
      [
        { x: 0, y: -0.02, w: 0.151, d: 0.104 },
        { x: 0, y: 0.12, w: 0.139, d: 0.098 },
        { x: 0, y: 0.29, w: 0.177, d: 0.117 },
        { x: 0, y: 0.405, w: 0.192, d: 0.11 },
        { x: 0, y: 0.485, w: 0.111, d: 0.082 },
        { x: 0, y: 0.52, w: 0.061, d: 0.055 },
      ],
      "wine",
      8,
      0.02,
    );
    const angles = Array.from({ length: 8 }, (_, i) => Math.PI / 8 + (i * Math.PI) / 4);
    shell(
      costume,
      "chaleco_abierto_ajustado_a_camisa",
      [
        { x: 0, y: 0.005, w: 0.177, d: 0.129 },
        { x: 0, y: 0.14, w: 0.166, d: 0.123 },
        { x: 0, y: 0.29, w: 0.203, d: 0.143 },
        { x: 0, y: 0.4, w: 0.218, d: 0.137 },
        { x: 0, y: 0.475, w: 0.138, d: 0.109 },
      ],
      "teal",
      8,
      0.02,
      angles,
      true,
    );
    // Neck opening ends at the repository's original collar height, immediately below the jaw.
    polygon(
      costume,
      "solapa_derecha",
      [
        [-0.059, 0.535],
        [-0.004, 0.499],
        [-0.043, 0.44],
        [-0.108, 0.49],
      ],
      0.02,
      "wine",
      0.07,
    );
    polygon(
      costume,
      "solapa_izquierda",
      [
        [0.004, 0.499],
        [0.059, 0.535],
        [0.108, 0.49],
        [0.043, 0.44],
      ],
      0.02,
      "wine",
      0.07,
    );
    flower(costume, "bordado_collar", -0.056, 0.486, 0.093, 0.018, "cream");
    for (const y of [0.12, 0.25, 0.36]) {
      const pts = Array.from({ length: 6 }, (_, j) => [
        Math.cos((j * Math.PI) / 3) * 0.006,
        y + Math.sin((j * Math.PI) / 3) * 0.006,
      ]);
      polygon(costume, "boton_hexagonal", pts, 0.005, "hair", 0.119);
    }
    const shawlMat = createVectorSculptureMaterial("#2E6A64");
    shawlMat.name = "rebozo_verde_repositorio";
    const shawl = group(costume, "rebozo_pieza_continua");
    // Three samples across the ribbon define a broad folded ridge; shell follows torso clearances.
    const path = [
      [0.099, 0.035, 0.155],
      [0.107, 0.25, 0.151],
      [0.12, 0.435, 0.135],
      [0.13, 0.482, 0.022],
      [0.12, 0.435, -0.135],
      [0.099, 0.22, -0.15],
      [0.095, 0.035, -0.148],
    ];
    const v = [],
      ix = [],
      width = 0.105,
      t = 0.02;
    for (const [x, y, z] of path)
      for (const [u, d] of [
        [-0.5, 0],
        [0, 0.01],
        [0.5, 0],
      ])
        v.push([x + width * u, y, z + d]);
    const N = v.length;
    v.push(...v.map((p) => [p[0], p[1], p[2] - t]));
    for (let k = 0; k < path.length - 1; k++)
      for (let j = 0; j < 2; j++) {
        const a = k * 3 + j,
          b = a + 1,
          c = a + 3,
          d = b + 3;
        ix.push(a, b, c, b, d, c, a + N, c + N, b + N, b + N, c + N, d + N);
      }
    for (let k = 0; k < path.length - 1; k++)
      for (const j of [0, 2]) {
        const a = k * 3 + j,
          b = a + 3;
        ix.push(a, b, a + N, b, b + N, a + N);
      }
    for (const row of [0, path.length - 1])
      for (let j = 0; j < 2; j++) {
        const a = row * 3 + j,
          b = a + 1;
        ix.push(a, a + N, b, b, a + N, b + N);
      }
    mesh(shawl, "rebozo_espesor_20mm", geo(v, ix), shawlMat).userData.thicknessMeters = t;
    polygon(
      shawl,
      "franja_delantera",
      [
        [0.047, 0.07],
        [0.151, 0.07],
        [0.152, 0.087],
        [0.048, 0.087],
      ],
      0.005,
      "cream",
      0.158,
    );
    polygon(
      shawl,
      "franja_posterior",
      [
        [0.042, 0.07],
        [0.147, 0.07],
        [0.148, 0.087],
        [0.043, 0.087],
      ],
      0.005,
      "cream",
      -0.173,
    );
    flower(shawl, "motivo_geometrico_grande", 0.099, 0.18, 0.158, 0.027, "cream");
    for (let j = 0; j < 5; j++) {
      const x = 0.048 + j * 0.021;
      polygon(
        shawl,
        "fleco_" + j,
        [
          [x, 0.035],
          [x + 0.012, 0.035],
          [x + 0.01, -0.006 - (j % 2) * 0.009],
          [x - 0.001, -0.004],
        ],
        0.008,
        "cream",
        0.142,
      );
    }
    // The original skull, nose ridge, ears, neck, head pivot, shoulders and limbs are preserved.
    const hair = r.hair;
    hair.name = "alex_cabello_tres_masas_sin_bolas";
    const hv = [],
      hi = [];
    for (let row = 0; row < 4; row++)
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4,
          f = Math.max(0, Math.cos(a)),
          b = Math.max(0, -Math.cos(a));
        const rx = [0.102, 0.126, 0.111, 0.051][row],
          rz = [0.098, 0.122, 0.111, 0.055][row];
        const y =
          [0.13 + f * 0.082 - b * 0.048, 0.209 + f * 0.035 - b * 0.01, 0.276, 0.293][row] +
          (row === 2 && j > 4 ? -0.006 : 0);
        hv.push([Math.sin(a) * rx, y, Math.cos(a) * rz - 0.01]);
      }
    for (let k = 0; k < 3; k++)
      for (let j = 0; j < 8; j++) {
        const a = k * 8 + j,
          b = k * 8 + ((j + 1) % 8),
          c = a + 8,
          d = b + 8;
        hi.push(a, b, c, b, d, c);
      }
    for (let j = 1; j < 7; j++) {
      hi.push(0, j + 1, j);
      hi.push(24, 24 + j, 24 + j + 1);
    }
    mesh(hair, "masa_1_envolvente_nuca_sienes", geo(hv, hi), "hair");
    // Broad front locks are sculpted volumes, not flat slabs or primitive balls.
    const hs = (_x, y) => 0.128 - (y - 0.18) * 0.4;
    const hairColors = [
      createVectorSculptureMaterial("#1A1210"),
      createVectorSculptureMaterial("#B32234"),
    ];
    hairColors[0].name = "cabello_oscuro";
    hairColors[1].name = "mecha_roja";
    function hairVolume(name, outline, center, depth, stripe) {
      const n = outline.length,
        v = outline.map(([x, y]) => [x, y, hs(x, y)]);
      v.push(...outline.map(([x, y]) => [x, y, hs(x, y) - depth]));
      v.push(
        [center[0], center[1], hs(...center) + 0.022],
        [center[0], center[1], hs(...center) - depth],
      );
      const ix = [],
        groups = [];
      for (let j = 0; j < n; j++) ix.push(2 * n, j, (j + 1) % n);
      for (let j = 0; j < n; j++) {
        const next = (j + 1) % n;
        ix.push(2 * n + 1, next + n, j + n, j, j + n, next, next, j + n, next + n);
      }
      groups.push([0, ix.length, 0]);
      function clip(poly, distance) {
        const out = [];
        for (let j = 0; j < poly.length; j++) {
          const a = poly[j],
            b = poly[(j + 1) % poly.length],
            da = distance(a),
            db = distance(b);
          if (da >= 0) out.push(a);
          if (da >= 0 !== db >= 0) {
            const t = da / (da - db);
            out.push(a.map((x, k) => x + (b[k] - x) * t));
          }
        }
        return out;
      }
      const scalar = (p) => (stripe === "left" ? p[0] - p[1] : p[0] + p[1]);
      const low = stripe === "left" ? -0.336 : 0.321,
        high = stripe === "left" ? -0.324 : 0.333,
        start = ix.length;
      for (let j = 0; j < n; j++) {
        let poly = [v[2 * n], v[j], v[(j + 1) % n]];
        poly = clip(poly, (p) => scalar(p) - low);
        if (poly.length < 3) continue;
        poly = clip(poly, (p) => high - scalar(p));
        if (poly.length < 3) continue;
        const base = v.length;
        v.push(...poly.map((p) => [p[0], p[1], p[2] + 0.0015]));
        for (let k = 1; k < poly.length - 1; k++) ix.push(base, base + k, base + k + 1);
      }
      groups.push([start, ix.length - start, 1]);
      let area = 0;
      for (let j = 0; j < n; j++) {
        const a = outline[j],
          b = outline[(j + 1) % n];
        area += a[0] * b[1] - b[0] * a[1];
      }
      if (area < 0)
        for (let j = 0; j < ix.length; j += 3) [ix[j + 1], ix[j + 2]] = [ix[j + 2], ix[j + 1]];
      const g = geo(v, ix);
      g.clearGroups();
      for (const [start, count, mi] of groups) g.addGroup(start, count, mi);
      return mesh(hair, name, g, hairColors);
    }
    hairVolume(
      "masa_2_onda_esculpida_izquierda",
      [
        [-0.109, 0.176],
        [-0.129, 0.213],
        [-0.119, 0.244],
        [-0.093, 0.267],
        [-0.054, 0.299],
        [-0.015, 0.302],
        [0.012, 0.278],
        [-0.02, 0.256],
        [-0.052, 0.239],
        [-0.074, 0.208],
        [-0.085, 0.18],
      ],
      [-0.074, 0.25],
      0.055,
      "left",
    );
    hairVolume(
      "masa_3_onda_esculpida_derecha",
      [
        [0.012, 0.279],
        [0.03, 0.297],
        [0.069, 0.286],
        [0.105, 0.262],
        [0.128, 0.227],
        [0.118, 0.191],
        [0.096, 0.172],
        [0.082, 0.212],
        [0.053, 0.253],
      ],
      [0.075, 0.251],
      0.052,
      "right",
    );
    // Rear accent interpolates the cap's own back facet, avoiding a hovering stripe.
    const rv = [],
      ri = [];
    for (let k = 0; k < 3; k++)
      for (const u of [0.3, 0.45]) {
        const a = hv[k * 8 + 4],
          b = hv[k * 8 + 5];
        rv.push([
          THREE.MathUtils.lerp(a[0], b[0], u),
          THREE.MathUtils.lerp(a[1], b[1], u),
          THREE.MathUtils.lerp(a[2], b[2], u) - 0.004,
        ]);
      }
    for (let k = 0; k < 2; k++) {
      const a = k * 2,
        b = a + 1,
        c = a + 2,
        d = a + 3;
      ri.push(a, c, b, b, c, d, b, c, a, d, c, b);
    }
    mesh(hair, "mecha_nuca_adherida", geo(rv, ri), "red");
    // User correction: round lenses, represented as clean ten-sided polygonal frames.
    const frames = group(r.head, "alex_lentes_redondos");
    const lensMat = createVectorSculptureMaterial("#F0E2C0");
    lensMat.name = "montura_marfil";
    for (const side of [-1, 1]) {
      const cx = side * 0.042,
        cy = 0.157;
      const outer = Array.from({ length: 10 }, (_, j) => {
        const a = (j * Math.PI * 2) / 10;
        return [cx + Math.cos(a) * 0.032, cy + Math.sin(a) * 0.032];
      });
      const inner = Array.from({ length: 10 }, (_, j) => {
        const a = (-j * Math.PI * 2) / 10;
        return [cx + Math.cos(a) * 0.026, cy + Math.sin(a) * 0.026];
      });
      polygon(frames, "aro_redondo_" + side, outer, 0.006, lensMat, 0.108, [inner]);
      const q = [
        [side * 0.073, 0.165, 0.11],
        [side * 0.1, 0.165, -0.012],
        [side * 0.1, 0.17, -0.012],
        [side * 0.073, 0.17, 0.11],
      ];
      mesh(frames, "patilla_recta_" + side, geo(q, [0, 1, 2, 0, 2, 3, 2, 1, 0, 3, 2, 0]), lensMat);
    }
    polygon(
      frames,
      "puente_lentes",
      [
        [-0.015, 0.157],
        [0.015, 0.157],
        [0.012, 0.164],
        [-0.012, 0.164],
      ],
      0.006,
      lensMat,
      0.11,
    );
    // Use the original material list for the unmodified spirit-transition function.
    // Each preview instance owns its materials; spirit transitions cannot tint another instance.
    const cloned = new Map();
    function own(m) {
      if (!m.isMeshStandardMaterial) return m;
      if (!cloned.has(m)) {
        const c = m.clone();
        c.userData = { ...m.userData, c: m.color.getHex(), e: 0 };
        cloned.set(m, c);
      }
      return cloned.get(m);
    }
    r.g.traverse((o) => {
      if (o.isMesh && o.material) {
        o.material = Array.isArray(o.material) ? o.material.map(own) : own(o.material);
        o.castShadow = o.receiveShadow = true;
      }
    });
    r.mats = [...new Set([...r.mats.map((m) => cloned.get(m) || m), ...cloned.values()])];
    r.g.userData = {
      artStudy: "v05",
      base: "src/chars3d.js",
      baseBlob: "be7468119d982b9d06d1a88681ea1a3e866ad00f",
      approval: "approved_2026_11_18",
      neckAndJointPositions: "original, unchanged",
      changes: ["hair", "layered torso clothing", "round glasses"],
      animationFunction: "original animateCharacter, unmodified",
    };
    return r;
  }

  // ---------- Skin Sensitivo (elenco-art.js del juego, makeAlexStudy): mismo cuerpo y cabello, catrín rojo ----------
  function frontSurfaceOf(mesh) {
    const p = mesh.geometry.attributes.position,
      ix = mesh.geometry.index;
    return (x, y) => {
      let best = -Infinity;
      const count = ix ? ix.count : p.count;
      for (let i = 0; i < count; i += 3) {
        const ids = [0, 1, 2].map((j) => (ix ? ix.getX(i + j) : i + j)),
          [A, B, C] = ids.map((j) => [p.getX(j), p.getY(j), p.getZ(j)]);
        const d = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]);
        if (Math.abs(d) < 1e-10) continue;
        const u = ((B[1] - C[1]) * (x - C[0]) + (C[0] - B[0]) * (y - C[1])) / d,
          v = ((C[1] - A[1]) * (x - C[0]) + (A[0] - C[0]) * (y - C[1])) / d,
          w = 1 - u - v;
        if (u >= -1e-5 && v >= -1e-5 && w >= -1e-5)
          best = Math.max(best, u * A[2] + v * B[2] + w * C[2]);
      }
      return Number.isFinite(best) ? best + 0.0018 : 0.1;
    };
  }
  function sensitivo(r) {
    const remove = [];
    r.acc.traverse((o) => {
      if (["chaleco_abierto_ajustado_a_camisa", "rebozo_pieza_continua"].includes(o.name))
        remove.push(o);
    });
    for (const o of remove) o.parent.remove(o);
    const glasses = r.head.getObjectByName("alex_lentes_redondos");
    if (glasses) glasses.parent.remove(glasses);
    const mat = (hex, name) => {
      const m = createVectorSculptureMaterial(hex);
      m.name = name;
      m.userData = { c: m.color.getHex(), e: 0 };
      return m;
    };
    const ivory = mat("#F0E0CA", "maquillaje_catrin_marfil"),
      red = mat("#B5263C", "maquillaje_rojo_carmesi"),
      wine = mat("#591221", "maquillaje_vino_oscuro");
    const shirt = mat("#AD2237", "camisa_elegante_roja"),
      embroidery = mat("#651729", "adornos_rojo_oscuro"),
      pants = mat("#3A1418", "pantalon_vino"),
      boots = mat("#2A1410", "calzado_vino");
    r.g.traverse((o) => {
      if (!o.isMesh || Array.isArray(o.material)) return;
      const c = o.material?.color?.getHex();
      if (c === 0x7a1f2e) o.material = shirt;
      else if (c === 0xd8a03a) o.material = embroidery;
      else if (c === 0x5a3a26) o.material = pants;
      else if (c === 0x3a2214) o.material = boots;
    });
    const skull = r.head.children.find((o) => o.isMesh && o.position.lengthSq() === 0);
    skull.material = ivory;
    const surface = frontSurfaceOf(skull),
      paint = new THREE.Group();
    paint.name = "maquillaje_catrin_rojo";
    r.head.add(paint);
    const draw = (name, points, m) => polygon(paint, name, points, 0.0012, m, 0, [], surface);
    for (const side of [-1, 1]) {
      const x = side * 0.043,
        y = 0.162;
      draw(
        "roseton_rojo_catrin",
        Array.from({ length: 16 }, (_, j) => {
          const a = (j * Math.PI) / 8,
            k = j % 2 ? 0.85 : 1;
          return [x + Math.cos(a) * 0.036 * k, y + Math.sin(a) * 0.033 * k];
        }),
        red,
      );
      draw(
        "cuenca_pintada_vino",
        Array.from({ length: 8 }, (_, j) => {
          const a = (j * Math.PI) / 4;
          return [x + Math.cos(a) * 0.023, y + Math.sin(a) * 0.02];
        }),
        wine,
      );
      draw(
        "arabesco_mejilla",
        [
          [side * 0.027, 0.119],
          [side * 0.047, 0.123],
          [side * 0.066, 0.112],
          [side * 0.06, 0.105],
          [side * 0.045, 0.114],
          [side * 0.032, 0.111],
        ],
        red,
      );
    }
    const nose = r.head.children.find(
      (o) =>
        o.isMesh && Math.abs(o.position.y - 0.125) < 1e-6 && Math.abs(o.position.z - 0.104) < 1e-6,
    );
    if (nose) nose.material = wine;
    draw(
      "nariz_pintada",
      [
        [-0.008, 0.128],
        [0.008, 0.128],
        [0, 0.143],
      ],
      wine,
    );
    draw(
      "sonrisa_catrin_pintada",
      [
        [-0.066, 0.1],
        [-0.044, 0.091],
        [0, 0.085],
        [0.044, 0.091],
        [0.066, 0.1],
        [0.061, 0.094],
        [0.043, 0.086],
        [0, 0.08],
        [-0.043, 0.086],
        [-0.061, 0.094],
      ],
      red,
    );
    for (let j = -3; j <= 3; j++) {
      const x = j * 0.012,
        y = 0.084 + Math.abs(j) * 0.002;
      draw(
        "raya_maquillaje_dientes",
        [
          [x - 0.0013, y - 0.006],
          [x + 0.0013, y - 0.006],
          [x + 0.0013, y + 0.006],
          [x - 0.0013, y + 0.006],
        ],
        wine,
      );
    }
    draw(
      "cruz_frontal_roja",
      [
        [-0.003, 0.203],
        [0.003, 0.203],
        [0.003, 0.212],
        [0.01, 0.212],
        [0.01, 0.217],
        [0.003, 0.217],
        [0.003, 0.228],
        [-0.003, 0.228],
        [-0.003, 0.217],
        [-0.01, 0.217],
        [-0.01, 0.212],
        [-0.003, 0.212],
      ],
      red,
    );
    draw(
      "diamante_menton",
      [
        [0, 0.048],
        [0.009, 0.058],
        [0, 0.069],
        [-0.009, 0.058],
      ],
      red,
    );
    const shirtMesh = r.acc.getObjectByName("camisa_ahusada_con_espesor");
    if (shirtMesh) {
      const shirtSurface = frontSurfaceOf(shirtMesh),
        ornament = new THREE.Group();
      r.acc.add(ornament);
      for (const side of [-1, 1]) {
        for (const y of [0.12, 0.24, 0.35]) {
          const x = side * 0.075;
          polygon(
            ornament,
            "flor_bordada_rojo_oscuro",
            Array.from({ length: 12 }, (_, j) => {
              const a = (j * Math.PI) / 6,
                rad = j % 2 ? 0.01 : 0.026;
              return [x + Math.cos(a) * rad, y + Math.sin(a) * rad];
            }),
            0.0015,
            embroidery,
            0,
            [],
            shirtSurface,
          );
        }
        polygon(
          ornament,
          "tallo_bordado",
          [
            [side * 0.073, 0.08],
            [side * 0.078, 0.08],
            [side * 0.078, 0.39],
            [side * 0.073, 0.39],
          ],
          0.0015,
          embroidery,
          0,
          [],
          shirtSurface,
        );
      }
    }
    r.acc.traverse((o) => {
      if (o.name === "bordado_collar") o.material = embroidery;
    });
    return r;
  }

  return { refine, sensitivo };
})();

// ---------- API para el portafolio ----------

/** Crea a Alex sin la linterna del juego (skin "curandero" o "sensitivo"). Mira hacia +Z, mide 1.70 m y tiene los pies en y = 0. */
export function createAlex({ skin = "curandero" } = {}) {
  const r = makeBaseCharacter("curandero");
  if (skin === "sensitivo") NDAAlexArt.sensitivo(r);
  // Rótula del codo: una esfera low poly del color de la manga tapa la unión al doblar el brazo
  for (const arm of [r.armL, r.armR]) {
    const elbow = arm.userData.elbow;
    const sleeve = elbow.children.find((o) => o.isMesh);
    if (!sleeve) continue;
    const joint = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.039, 1).toNonIndexed(),
      sleeve.material,
    );
    joint.geometry.computeVertexNormals();
    joint.name = "rotula_codo";
    elbow.add(joint);
  }
  r.handR.visible = false;
  r.lamp.visible = false;
  r.spirit.visible = false;
  return r;
}

/** Pose de espera dentro de la cápsula: flota, respira y sigue con la mirada al puntero (px, py en -1..1). */
export function animateAlexIdle(r, t, px = 0, py = 0) {
  r.body.scale.set(1, 1, 1);
  const eL = r.armL.userData.elbow,
    eR = r.armR.userData.elbow;
  const kL = r.legL.userData.knee,
    kR = r.legR.userData.knee;
  const breath = Math.sin(t * 1.6);
  r.body.position.set(0, 0, 0);
  r.hips.position.y = r.hipY;
  r.torso.rotation.set(0.03 * breath, px * 0.12, 0);
  r.torso.scale.y = 1 + breath * 0.008;
  r.head.rotation.set(-py * 0.25, px * 0.45 + Math.sin(t * 0.43) * 0.08, 0);
  // Brazos sueltos, como suspendido en líquido
  r.armL.rotation.set(-0.05 + Math.sin(t * 0.9) * 0.06, 0, 0.18 + Math.sin(t * 1.1) * 0.05);
  r.armR.rotation.set(
    -0.05 + Math.sin(t * 0.9 + 1) * 0.06,
    0,
    -0.18 - Math.sin(t * 1.1 + 1) * 0.05,
  );
  eL.rotation.z = 0;
  eR.rotation.z = 0;
  eL.rotation.x = -0.25 + Math.sin(t * 1.3) * 0.05;
  eR.rotation.x = -0.25 + Math.sin(t * 1.3 + 0.7) * 0.05;
  // Piernas ligeramente dobladas, una más que otra
  r.legL.rotation.set(0.08 + Math.sin(t * 0.8) * 0.04, 0, 0.03);
  r.legR.rotation.set(-0.04 + Math.sin(t * 0.8 + 2) * 0.04, 0, -0.03);
  kL.rotation.x = 0.18;
  kR.rotation.x = 0.32;
  r.hand.rotation.set(0, 0, 0);
}

// ---------- Poses para el acompañante de la portada ----------
// Cada pose es un objetivo de ángulos; animateAlexPose mezcla suavemente hacia él y le suma la respiración.
// armL está en +X (su izquierda, a la derecha de la pantalla) y armR en −X.
const REST = {
  aLx: -0.05,
  aLz: 0.12,
  aRx: -0.05,
  aRz: -0.12,
  eL: -0.2,
  eR: -0.2,
  eLz: 0,
  eRz: 0,
  tX: 0,
  tY: 0,
  hX: 0,
  hY: 0,
  lift: 0,
};
export const POSES = {
  idle: {},
  // Saluda con la mano derecha en alto
  // El brazo sube de lado y el antebrazo se dobla hacia arriba en el mismo plano; la mano oscila desde el codo
  wave: { aRz: -1.5, aRx: -0.2, eR: -0.1, eRz: -1.4, hY: -0.15, hX: -0.05, wave: 1 },
  // Señala hacia el contenido (a su derecha, la izquierda de la pantalla)
  point: { aRz: -1.45, aRx: -0.35, eR: 0, tY: -0.25, hY: -0.55 },
  // Celebra con los dos brazos arriba y salta
  cheer: { aLz: 2.6, aRz: -2.6, eL: -0.3, eR: -0.3, hX: -0.2, jump: 1 },
  // Piensa con la mano en la barbilla
  think: {
    aLx: -1.25,
    aLz: 0.35,
    eL: -2.1,
    eLz: 0.6,
    aRx: 0.15,
    aRz: -0.35,
    eR: -1.2,
    hX: 0.15,
    hY: 0.2,
    tX: 0.05,
  },
  // Cura: levanta la mano derecha hacia el frente y se inclina un poco
  heal: { aRx: -2.05, aRz: -0.25, eR: -0.35, aLz: 0.3, tX: -0.06, hX: -0.18, hY: -0.1 },
  // Reverencia de despedida
  bow: { tX: 0.55, hX: 0.25, aLx: 0.2, aRx: 0.2, eL: -0.4, eR: -0.4 },
};

/** Crea el estado de mezcla de poses. */
export function createPoseState() {
  return { cur: { ...REST, wave: 0, jump: 0 }, target: "idle" };
}

export function animateAlexPose(r, state, t, dt) {
  const goal = { ...REST, wave: 0, jump: 0, ...(POSES[state.target] || {}) };
  const k = Math.min(1, dt * 6);
  for (const key in goal) state.cur[key] += (goal[key] - state.cur[key]) * k;
  const c = state.cur,
    breath = Math.sin(t * 1.6);
  const eL = r.armL.userData.elbow,
    eR = r.armR.userData.elbow;
  const kL = r.legL.userData.knee,
    kR = r.legR.userData.knee;
  const hop = Math.max(0, Math.sin(t * 7)) * 0.12 * c.jump;
  r.body.position.set(0, hop, 0);
  // Estirar y encoger: se aplasta al tocar el suelo y se estira al subir
  const phase = Math.sin(t * 7);
  const squash = c.jump * (phase < 0 ? 0.09 * -phase : -0.05 * phase);
  r.body.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5);
  r.hips.position.y = r.hipY;
  r.torso.rotation.set(c.tX + 0.02 * breath, c.tY, 0);
  r.torso.scale.y = 1 + breath * 0.008;
  r.head.rotation.set(c.hX, c.hY + Math.sin(t * 0.43) * 0.06, 0);
  r.armL.rotation.set(c.aLx, 0, c.aLz);
  r.armR.rotation.set(c.aRx, 0, c.aRz + Math.sin(t * 7) * 0.06 * c.wave);
  eL.rotation.set(c.eL, 0, c.eLz);
  eR.rotation.set(c.eR, 0, c.eRz + Math.sin(t * 7 + 0.5) * 0.38 * c.wave);
  r.legL.rotation.set(-0.1 * c.jump * (hop > 0 ? 1 : 0), 0, 0.03);
  r.legR.rotation.set(-0.1 * c.jump * (hop > 0 ? 1 : 0), 0, -0.03);
  kL.rotation.x = 0.05 + 0.2 * c.jump;
  kR.rotation.x = 0.05 + 0.2 * c.jump;
  r.hand.rotation.set(0, 0, 0);
}
