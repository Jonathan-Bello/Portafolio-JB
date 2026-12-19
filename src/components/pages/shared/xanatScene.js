// @ts-nocheck
// Vistas de Xanat para el escenario único (src/utils/stage.js):
// - "xanat": acompaña Proyectos y Blog; corre cuando haces scroll y salta al pasar por un proyecto o una entrada.
// - "runner": cruza la parte baja de la pantalla durante la transición entre páginas.
import * as THREE from "three";
import { createXanat, animateXanat } from "./xanatRig.js";

const JUMP_LENGTH = 0.9;
const RUN_LENGTH = 1.5;

function disposeScene(scene) {
  scene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material)
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
  });
}

function contactShadow() {
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.3, 24),
    new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.y = 0.35;
  return shadow;
}

/** Xanat pequeño en la esquina de Proyectos y Blog. */
export function createXanatCompanionView() {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 3 / 4, 0.1, 20);
  camera.position.set(0, 0.72, 3.5);
  camera.lookAt(0, 0.66, 0);

  const shadow = contactShadow();
  scene.add(shadow);
  const xanat = createXanat();
  // Mira hacia el contenido (a la izquierda) y un poco de tres cuartos: así se nota que es un recorte con grosor
  xanat.g.scale.x = -1;
  xanat.g.rotation.y = -0.45;
  scene.add(xanat.g);

  let elapsed = 0,
    runUntil = -1,
    jumpT = -1;

  return {
    scene,
    camera,
    resize(w, h) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    update(dt) {
      elapsed += dt;
      if (jumpT >= 0) {
        jumpT += dt;
        animateXanat(xanat, "jump", elapsed, jumpT / JUMP_LENGTH);
        if (jumpT >= JUMP_LENGTH) jumpT = -1;
      } else {
        animateXanat(xanat, elapsed < runUntil ? "run" : "idle", elapsed);
      }
      shadow.scale.x = 1 - xanat.g.position.y * 1.2;
    },
    pointer() {},
    /** "run": corre un momento (se alarga mientras sigas haciendo scroll) · "jump" o "celebrate": salta. */
    action(name) {
      if (name === "run") runUntil = elapsed + 0.45;
      else if ((name === "jump" || name === "celebrate") && jumpT < 0) jumpT = 0;
    },
    principle() {
      if (jumpT >= 0) return "crouch";
      return elapsed < runUntil ? "timing" : "cutout";
    },
    dispose() {
      disposeScene(scene);
    },
  };
}

/** Xanat cruzando la pantalla de izquierda a derecha mientras cambia la página. */
export function createXanatRunnerView() {
  const scene = new THREE.Scene();
  const VIEW_H = 1.5;
  const camera = new THREE.OrthographicCamera(-1, 1, VIEW_H, 0, 0.1, 20);
  camera.position.set(0, 0, 5);

  const xanat = createXanat();
  xanat.g.rotation.y = 0.3;
  xanat.g.position.y = 0.12;
  scene.add(xanat.g);

  // Polvo: cuadritos que se quedan atrás y se desvanecen (acción secundaria)
  const DUST = 10;
  const dustMat = new THREE.MeshBasicMaterial({ color: 0xb4b4c2, transparent: true, opacity: 0 });
  const dust = Array.from({ length: DUST }, () => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.05), dustMat.clone());
    m.userData.life = -1;
    scene.add(m);
    return m;
  });
  let nextDust = 0,
    dustTimer = 0;

  let halfW = 2,
    elapsed = 0,
    runT = -1;

  return {
    scene,
    camera,
    resize(w, h) {
      halfW = (VIEW_H * (w / h)) / 2;
      camera.left = -halfW;
      camera.right = halfW;
      camera.top = VIEW_H;
      camera.bottom = 0;
      camera.updateProjectionMatrix();
    },
    update(dt) {
      elapsed += dt;
      if (runT >= 0) {
        runT += dt;
        const k = Math.min(1, runT / RUN_LENGTH);
        const from = -halfW - 0.5,
          to = halfW + 0.5;
        xanat.g.position.x = from + (to - from) * k;
        animateXanat(xanat, "run", elapsed);
        xanat.g.position.y = 0.12 + xanat.g.position.y;
        dustTimer += dt;
        if (dustTimer > 0.09) {
          dustTimer = 0;
          const d = dust[nextDust++ % DUST];
          d.position.set(xanat.g.position.x - 0.12, 0.14, 0.4);
          d.userData.life = 0;
        }
        if (k >= 1) runT = -1;
      }
      xanat.g.visible = runT >= 0;
      for (const d of dust) {
        if (d.userData.life < 0) continue;
        d.userData.life += dt;
        const life = d.userData.life / 0.5;
        d.material.opacity = Math.max(0, 0.7 * (1 - life));
        d.position.y += dt * 0.25;
        d.rotation.z += dt * 3;
        d.scale.setScalar(1 + life);
        if (life >= 1) d.userData.life = -1;
      }
    },
    pointer() {},
    /** "run": arranca el cruce. */
    action(name) {
      if (name === "run") runT = 0;
    },
    principle() {
      return runT >= 0 ? "timing" : null;
    },
    dispose() {
      disposeScene(scene);
    },
  };
}
