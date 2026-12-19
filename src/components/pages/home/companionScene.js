// @ts-nocheck
// Alex pequeño que acompaña el scroll de la portada. Vista del escenario único (src/utils/stage.js).
import * as THREE from "three";
import { createAlex, animateAlexPose, createPoseState } from "@components/pages/about/alexRig.js";

const PRINCIPLES = {
  cheer: "squash",
  wave: "easing",
  point: "easing",
  think: "easing",
  bow: "easing",
  idle: "secondary",
};

export function createCompanionView() {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 3 / 4, 0.1, 30);
  camera.position.set(0, 1.15, 5.2);
  camera.lookAt(0, 0.98, 0);

  scene.add(new THREE.HemisphereLight(0xfff1e6, 0x2a1414, 1.6));
  const key = new THREE.DirectionalLight(0xffe4cc, 2.2);
  key.position.set(2, 3, 4);
  const rim = new THREE.PointLight(0xfd3836, 5, 5, 1.5);
  rim.position.set(-1, 1.8, -1.2);
  scene.add(key, rim);

  // Sombra de contacto: un disco suave bajo los pies
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 24),
    new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.002;
  scene.add(shadow);

  const alex = createAlex();
  alex.g.rotation.y = -0.35; // de tres cuartos, mirando hacia el contenido
  scene.add(alex.g);

  const pose = createPoseState();
  pose.target = "wave";
  let elapsed = 0,
    cheerUntil = -1,
    base = "wave";

  return {
    scene,
    camera,
    resize(w, h) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    update(dt) {
      elapsed += dt;
      pose.target = elapsed < cheerUntil ? "cheer" : base;
      animateAlexPose(alex, pose, elapsed, dt);
      shadow.scale.setScalar(1 - alex.body.position.y * 1.5);
    },
    pointer() {},
    /** "celebrate": celebra unos segundos (easter eggs) · cualquier otro nombre: pose de la sección. */
    action(name) {
      if (name === "celebrate") cheerUntil = elapsed + 2.5;
      else base = name;
    },
    principle() {
      return PRINCIPLES[pose.target] || "easing";
    },
    dispose() {
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material)
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      });
    },
  };
}
