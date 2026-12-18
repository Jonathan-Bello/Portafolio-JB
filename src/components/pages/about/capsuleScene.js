// @ts-nocheck
// Escena de la cápsula de cristal con Alex flotando. Se importa de forma diferida desde AboutCharacter.astro,
// así Three.js no entra en la carga inicial de la página.
import * as THREE from "three";
import { createAlex, animateAlexIdle } from "./alexRig.js";

const RED = 0xfd3836;

/** Brillo de borde (fresnel) para que el cristal se lea sin usar transmisión, que es cara en móvil. */
function fresnelMaterial(color, power, intensity) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uPower: { value: power },
      uIntensity: { value: intensity },
    },
    vertexShader: `
      varying vec3 vN; varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uColor; uniform float uPower; uniform float uIntensity;
      varying vec3 vN; varying vec3 vV;
      void main() {
        float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), uPower);
        gl_FragColor = vec4(uColor * f * uIntensity, f * uIntensity);
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

function buildCapsule() {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({
    color: 0x1c1a1c,
    roughness: 0.55,
    metalness: 0.6,
    flatShading: true,
  });
  const glow = new THREE.MeshBasicMaterial({ color: RED });
  const R = 0.62,
    H = 2.2;

  // Base y tapa hexagonales, low poly como el personaje
  const base = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.12, R + 0.2, 0.22, 6), metal);
  base.position.y = 0.11;
  const baseRing = new THREE.Mesh(
    new THREE.CylinderGeometry(R + 0.04, R + 0.04, 0.03, 6, 1, true),
    glow,
  );
  baseRing.position.y = 0.235;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.16, R + 0.1, 0.18, 6), metal);
  top.position.y = H + 0.09;
  const topRing = baseRing.clone();
  topRing.position.y = H - 0.005;
  g.add(base, baseRing, top, topRing);

  // Cristal: cuerpo apenas tintado + brillo de borde
  const tube = new THREE.CylinderGeometry(R, R, H - 0.24, 32, 1, true);
  const glass = new THREE.Mesh(
    tube,
    new THREE.MeshStandardMaterial({
      color: 0x9fb4c0,
      roughness: 0.08,
      metalness: 0,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  const rim = new THREE.Mesh(tube, fresnelMaterial(0xffd9d4, 2.4, 0.9));
  glass.position.y = rim.position.y = 0.24 + (H - 0.24) / 2;
  glass.renderOrder = rim.renderOrder = 2;
  g.add(glass, rim);

  // Reflejo vertical fijo en el cristal
  const streak = new THREE.Mesh(
    new THREE.PlaneGeometry(0.07, H - 0.5),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
    }),
  );
  streak.position.set(-R * 0.55, glass.position.y, R * 0.82);
  streak.rotation.y = -0.6;
  streak.renderOrder = 3;
  g.add(streak);

  // Burbujas
  const COUNT = 36,
    pos = new Float32Array(COUNT * 3),
    speed = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    const a = Math.random() * Math.PI * 2,
      rr = Math.sqrt(Math.random()) * (R - 0.08);
    pos.set([Math.cos(a) * rr, 0.3 + Math.random() * (H - 0.6), Math.sin(a) * rr], i * 3);
    speed[i] = 0.12 + Math.random() * 0.25;
  }
  const bubbleGeo = new THREE.BufferGeometry();
  bubbleGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const bubbles = new THREE.Points(
    bubbleGeo,
    new THREE.PointsMaterial({
      color: 0xffe2dc,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  );
  g.add(bubbles);

  return { g, bubbles, speed, H, baseRing, topRing };
}

/**
 * Monta la escena en un canvas. Devuelve controles para pausar, reanudar y limpiar.
 * @param {HTMLCanvasElement} canvas
 * @param {{ lowPower?: boolean }} [opts]
 */
export function mountCapsule(canvas, opts = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !opts.lowPower,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.lowPower ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 1.4, 7);
  camera.lookAt(0, 1.2, 0);

  scene.add(new THREE.HemisphereLight(0xfff1e6, 0x1a0c0c, 1.3));
  const key = new THREE.DirectionalLight(0xffe4cc, 2.2);
  key.position.set(2.5, 3.5, 4);
  const rimLight = new THREE.PointLight(RED, 6, 6, 1.5);
  rimLight.position.set(-1.2, 1.6, -1.4);
  const under = new THREE.PointLight(RED, 1.5, 1.6, 2);
  under.position.set(0, 0.35, 0.3);
  scene.add(key, rimLight, under);

  const capsule = buildCapsule();
  scene.add(capsule.g);

  const alex = createAlex();
  alex.g.position.y = 0.32;
  alex.g.scale.setScalar(0.92);
  scene.add(alex.g);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const clock = new THREE.Clock();
  let raf = 0,
    running = false,
    elapsed = 0;

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // En pantallas angostas alejamos la cámara para que la cápsula entera quepa
    camera.position.z = w / h < 0.7 ? 8.2 : 7;
    camera.updateProjectionMatrix();
  }

  function frame(dt) {
    elapsed += dt;
    const t = elapsed;
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);

    alex.g.position.y = 0.32 + Math.sin(t * 1.1) * 0.05;
    alex.g.rotation.y = Math.sin(t * 0.35) * 0.35 + pointer.x * 0.35;
    animateAlexIdle(alex, t, pointer.x, pointer.y);

    const p = capsule.bubbles.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let y = p.getY(i) + capsule.speed[i] * dt;
      if (y > capsule.H - 0.25) y = 0.3;
      p.setY(i, y);
    }
    p.needsUpdate = true;

    const pulse = 0.75 + Math.sin(t * 2) * 0.25;
    capsule.baseRing.material.color.setRGB(0.99 * pulse + 0.01, 0.22 * pulse, 0.21 * pulse);
    under.intensity = 1 + pulse;
    renderer.render(scene, camera);
  }

  function loop() {
    raf = requestAnimationFrame(loop);
    frame(Math.min(clock.getDelta(), 0.05));
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  return {
    start() {
      if (running) return;
      running = true;
      clock.getDelta();
      loop();
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    /** Dibuja un solo cuadro en el tiempo t (sirve para capturas y para el modo sin movimiento). */
    renderAt(t) {
      elapsed = t;
      frame(0);
    },
    setPointer(x, y) {
      pointer.tx = x;
      pointer.ty = y;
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
