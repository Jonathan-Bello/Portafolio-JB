// @ts-nocheck
// Alex pequeño que acompaña el scroll de la portada. Se importa de forma diferida desde HomeCompanion.astro.
import * as THREE from "three";
import { createAlex, animateAlexPose, createPoseState } from "@components/pages/about/alexRig.js";

/**
 * @param {HTMLCanvasElement} canvas
 */
export function mountCompanion(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 30);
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
  // Reloj propio con performance.now (THREE.Clock está obsoleto)
  let last = performance.now();
  const delta = () => {
    const now = performance.now();
    const d = (now - last) / 1000;
    last = now;
    return d;
  };
  let raf = 0,
    running = false,
    elapsed = 0,
    cheerUntil = -1,
    base = "wave";

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function loop() {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(delta(), 0.05);
    elapsed += dt;
    pose.target = elapsed < cheerUntil ? "cheer" : base;
    animateAlexPose(alex, pose, elapsed, dt);
    shadow.scale.setScalar(1 - alex.body.position.y * 1.5);
    renderer.render(scene, camera);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  return {
    start() {
      if (running) return;
      running = true;
      delta();
      loop();
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    setPose(name) {
      base = name;
    },
    /** Celebra unos segundos (easter eggs) y vuelve a la pose de la sección. */
    celebrate() {
      cheerUntil = elapsed + 2.5;
    },
    dispose() {
      this.stop();
      ro.disconnect();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material)
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
