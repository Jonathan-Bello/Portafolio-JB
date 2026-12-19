// @ts-nocheck
// Escena de la cápsula de cristal con Alex flotando. Se importa de forma diferida desde AboutCharacter.astro,
// así Three.js no entra en la carga inicial de la página.
import * as THREE from "three";
import { createAlex, animateAlexIdle, animateAlexPose, createPoseState } from "./alexRig.js";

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

function buildCapsule(lowPower) {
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
  // El cristal vive en su propio grupo, con origen en la base, para poder bajarlo al abrir la cápsula
  const glassGroup = new THREE.Group();
  glassGroup.position.y = 0.24;
  glass.position.y -= 0.24;
  rim.position.y -= 0.24;
  glassGroup.add(glass, rim);
  g.add(glassGroup);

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
  glassGroup.add(streak);

  // Burbujas
  const COUNT = lowPower ? 16 : 36,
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

  return { g, glassGroup, bubbles, speed, H, baseRing, topRing };
}

/**
 * Vista de la cápsula para el escenario único (src/utils/stage.js): no tiene renderer propio.
 * @param {{ lowPower?: boolean }} [opts]
 */
export function createCapsuleView(opts = {}) {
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

  const capsule = buildCapsule(opts.lowPower);
  scene.add(capsule.g);

  // Skin: el Sensitivo usa el mismo esqueleto que el Curandero, solo cambia la ropa y el maquillaje
  let skin = "curandero",
    swapT = -1;
  let alex = createAlex();
  alex.g.position.y = 0.32;
  alex.g.scale.setScalar(0.92);
  scene.add(alex.g);
  function setSkin(next) {
    if (next === skin || (next !== "curandero" && next !== "sensitivo")) return;
    skin = next;
    scene.remove(alex.g);
    alex.g.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    alex = createAlex({ skin });
    alex.g.position.y = 0.32;
    scene.add(alex.g);
    healT = -1;
    swapT = 0;
  }

  // Acción al hacer clic: Alex cura y suelta un destello rojo desde la mano
  const BURST = 56;
  const burstDirs = new Float32Array(BURST * 3);
  for (let i = 0; i < BURST; i++) {
    const v = new THREE.Vector3().randomDirection();
    burstDirs.set([v.x, v.y, v.z], i * 3);
  }
  const burstGeo = new THREE.BufferGeometry();
  burstGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(BURST * 3), 3));
  const burst = new THREE.Points(
    burstGeo,
    new THREE.PointsMaterial({
      color: 0xff6866,
      size: 0.06,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.06, 0.09, 6),
    new THREE.MeshBasicMaterial({
      color: RED,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    }),
  );
  burst.renderOrder = halo.renderOrder = 4;
  scene.add(burst, halo);
  const handPos = new THREE.Vector3();
  let healT = -1;
  const HEAL_LENGTH = 1.6;

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  // Easter egg: la cápsula se abre, Alex sale a saludar y regresa
  const poseState = createPoseState();
  let eggT = -1;
  const EGG_LENGTH = 4.5;
  let elapsed = 0;

  // Modo profesor: estela de la mano para ver el arco de la acción
  const TRAIL = 28;
  const trailPts = new Float32Array(TRAIL * 3);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPts, 3));
  const trail = new THREE.Line(
    trailGeo,
    new THREE.LineDashedMaterial({
      color: 0xffffff,
      dashSize: 0.05,
      gapSize: 0.035,
      transparent: true,
      opacity: 0.85,
      depthTest: false,
    }),
  );
  trail.renderOrder = 5;
  trail.visible = false;
  scene.add(trail);
  const trailHand = new THREE.Vector3();

  function resize(w, h) {
    camera.aspect = w / h;
    // En pantallas angostas alejamos la cámara para que la cápsula entera quepa
    camera.position.z = w / h < 0.7 ? 8.2 : 7;
    camera.updateProjectionMatrix();
  }

  let flash = 0;
  function frame(dt, teacher) {
    elapsed += dt;
    flash = 0;
    const t = elapsed;
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);

    alex.g.position.y = 0.32 + Math.sin(t * 1.1) * 0.05;
    alex.g.rotation.y = Math.sin(t * 0.35) * 0.35 + pointer.x * 0.35;
    if (eggT >= 0) {
      eggT += dt;
      // 0→0.6 s se abre; 0.6→3.9 s fuera saludando y celebrando; después vuelve y se cierra
      const out = eggT < 0.6 ? eggT / 0.6 : eggT < 3.9 ? 1 : Math.max(0, 1 - (eggT - 3.9) / 0.6);
      const ease = out * out * (3 - 2 * out);
      capsule.glassGroup.scale.y = 1 - ease * 0.97;
      alex.g.position.z = ease * 0.9;
      alex.g.position.y = 0.32 - ease * 0.08;
      alex.g.rotation.y *= 1 - ease;
      poseState.target = eggT < 2.4 ? "wave" : eggT < 3.9 ? "cheer" : "idle";
      animateAlexPose(alex, poseState, t, dt);
      if (eggT > EGG_LENGTH) {
        eggT = -1;
        capsule.glassGroup.scale.y = 1;
        alex.g.position.z = 0;
      }
    } else if (healT >= 0) {
      healT += dt;
      // El Curandero cura; el Sensitivo saluda
      const acting = skin === "curandero" ? healT < 1.15 : healT < 1.7;
      poseState.target = acting ? (skin === "curandero" ? "heal" : "wave") : "idle";
      animateAlexPose(alex, poseState, t, dt);
      // El destello sale cuando la mano ya está arriba
      const k = (healT - 0.35) / 0.9;
      if (skin === "curandero" && k > 0 && k < 1) {
        alex.handR.getWorldPosition(handPos);
        const arr = burst.geometry.attributes.position;
        for (let i = 0; i < BURST; i++) {
          const r = 0.05 + k * 0.7 * (0.6 + (i % 5) * 0.1);
          arr.setXYZ(
            i,
            handPos.x + burstDirs[i * 3] * r,
            handPos.y + burstDirs[i * 3 + 1] * r,
            handPos.z + burstDirs[i * 3 + 2] * r,
          );
        }
        arr.needsUpdate = true;
        burst.material.opacity = 1 - k;
        halo.position.copy(handPos);
        halo.lookAt(camera.position);
        halo.scale.setScalar(1 + k * 7);
        halo.material.opacity = 0.9 * (1 - k);
        flash = 1 - k;
      } else {
        burst.material.opacity = halo.material.opacity = 0;
      }
      if (healT > HEAL_LENGTH) healT = -1;
    } else {
      animateAlexIdle(alex, t, pointer.x, pointer.y);
    }

    // Cambio de skin: Alex gira y aparece con un pequeño rebote (anticipación y remate)
    if (swapT >= 0) {
      swapT += dt;
      const k = Math.min(1, swapT / 0.6);
      const back = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
      alex.g.scale.setScalar(0.92 * back);
      alex.g.rotation.y += (1 - k) * Math.PI * 2;
      if (k >= 1) swapT = -1;
    } else alex.g.scale.setScalar(0.92);

    const p = capsule.bubbles.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let y = p.getY(i) + capsule.speed[i] * dt;
      if (y > capsule.H - 0.25) y = 0.3;
      p.setY(i, y);
    }
    p.needsUpdate = true;

    const pulse = 0.75 + Math.sin(t * 2) * 0.25;
    capsule.baseRing.material.color.setRGB(0.99 * pulse + 0.01, 0.22 * pulse, 0.21 * pulse);
    under.intensity = 1 + pulse + flash * 5;
    // Estela de la mano derecha en modo profesor
    trail.visible = !!teacher && (healT >= 0 || eggT >= 0);
    if (trail.visible) {
      alex.handR.getWorldPosition(trailHand);
      trailPts.copyWithin(3, 0, (TRAIL - 1) * 3);
      trailPts.set([trailHand.x, trailHand.y, trailHand.z], 0);
      trailGeo.attributes.position.needsUpdate = true;
      trail.computeLineDistances();
    } else {
      alex.handR.getWorldPosition(trailHand);
      for (let i = 0; i < TRAIL; i++) trailPts.set([trailHand.x, trailHand.y, trailHand.z], i * 3);
    }
  }

  return {
    scene,
    camera,
    resize,
    update(dt, ctx = {}) {
      frame(dt, ctx.teacher);
    },
    pointer(x, y) {
      pointer.tx = x;
      pointer.ty = y;
    },
    /** "heal": Alex cura (o saluda, con el Sensitivo) · "celebrate": se abre la cápsula y sale a saludar ·
     *  "skin:curandero" | "skin:sensitivo": cambia la skin. */
    action(name) {
      if (name === "heal" && healT < 0 && eggT < 0) healT = 0;
      if (name === "celebrate" && eggT < 0) eggT = 0;
      if (name.startsWith("skin:")) setSkin(name.slice(5));
    },
    /** Principio de animación que se ve ahora (para el modo profesor). */
    principle() {
      if (eggT >= 0) return "staging";
      if (healT >= 0) return skin === "curandero" ? "anticipation" : "easing";
      return "secondary";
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
