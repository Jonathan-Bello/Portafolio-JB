// @ts-nocheck
// Escenario único: un solo canvas (y un solo contexto WebGL) para todo el sitio.
// Cada vista 3D se dibuja dentro del rectángulo de su ancla HTML ([data-stage-view]) con viewport + scissor.
// Se importa de forma diferida desde SiteStage.astro, así Three.js nunca entra en la carga inicial.
import * as THREE from "three";
import { createCapsuleView } from "@components/pages/about/capsuleScene.js";
import { createCompanionView } from "@components/pages/home/companionScene.js";
import {
  createXanatCompanionView,
  createXanatRunnerView,
} from "@components/pages/shared/xanatScene.js";

// Qué vista existe y en qué niveles de calidad se monta (1 = ligero en móvil, 2 = escritorio)
const VIEWS = {
  capsule: { tiers: [1, 2], create: (tier) => createCapsuleView({ lowPower: tier < 2 }) },
  companion: { tiers: [2], create: () => createCompanionView() },
  xanat: { tiers: [2], create: () => createXanatCompanionView() },
  runner: { tiers: [2], create: () => createXanatRunnerView() },
};

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ tier: 1 | 2, onPrinciple?: (anchor: HTMLElement, key: string | null) => void }} opts
 */
export function createStage(canvas, opts) {
  const tier = opts.tier;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: tier > 1,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(tier > 1 ? Math.min(window.devicePixelRatio || 1, 1.5) : 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = false;

  /** @type {Map<HTMLElement, { name: string, view: any, w: number, h: number, visible: boolean, principle: string | null }>} */
  const mounted = new Map();
  const building = new Set();
  const visibility = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const item = mounted.get(entry.target);
        if (item) item.visible = entry.isIntersecting;
      }
      sync();
    },
    { rootMargin: "50px" },
  );

  let raf = 0,
    running = false,
    last = performance.now(),
    teacher = false,
    dirty = true;

  function size() {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    dirty = true;
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const H = window.innerHeight;

    renderer.setScissorTest(false);
    renderer.clear();
    renderer.setScissorTest(true);
    for (const [anchor, item] of mounted) {
      if (!item.visible) continue;
      const r = anchor.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > H) continue;
      if (dirty || r.width !== item.w || r.height !== item.h) {
        item.w = r.width;
        item.h = r.height;
        item.view.resize(r.width, r.height);
      }
      item.view.update(dt, { teacher });
      renderer.setViewport(r.left, H - r.bottom, r.width, r.height);
      renderer.setScissor(r.left, H - r.bottom, r.width, r.height);
      renderer.render(item.view.scene, item.view.camera);

      // Modo profesor: avisa cuando cambia el principio que se está viendo
      const key = teacher ? item.view.principle() : null;
      if (key !== item.principle) {
        item.principle = key;
        opts.onPrinciple?.(anchor, key);
      }
    }
    dirty = false;
  }

  function sync() {
    const anyVisible = [...mounted.values()].some((item) => item.visible);
    if (anyVisible && !document.hidden) {
      if (running) return;
      running = true;
      last = performance.now();
      frame();
    } else {
      running = false;
      cancelAnimationFrame(raf);
      // Deja el canvas limpio para que no quede un cuadro congelado encima del contenido
      renderer.setScissorTest(false);
      renderer.clear();
    }
  }

  const onPointer = (event) => {
    for (const [anchor, item] of mounted) {
      if (!item.visible) continue;
      const r = anchor.getBoundingClientRect();
      const x = ((event.clientX - r.left) / r.width) * 2 - 1;
      const y = ((event.clientY - r.top) / r.height) * 2 - 1;
      item.view.pointer(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
    }
  };

  window.addEventListener("resize", size, { passive: true });
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("visibilitychange", sync);
  size();

  return {
    /** Monta las vistas de las anclas presentes y desmonta las que ya no están (navegación con ClientRouter). */
    scan() {
      const anchors = new Set(document.querySelectorAll("[data-stage-view]"));
      for (const [anchor, item] of mounted) {
        if (anchors.has(anchor) && anchor.isConnected) continue;
        visibility.unobserve(anchor);
        item.view.dispose();
        mounted.delete(anchor);
      }
      dirty = true;
      sync();
      // Cada vista se arma en su propia tarea y sus shaders se compilan sin bloquear (compileAsync),
      // para que ninguna tarea larga congele la página mientras aparece el 3D
      for (const anchor of anchors) {
        if (mounted.has(anchor) || building.has(anchor)) continue;
        const name = anchor.dataset.stageView;
        const def = VIEWS[name];
        if (!def || !def.tiers.includes(tier)) continue;
        building.add(anchor);
        setTimeout(async () => {
          const view = def.create(tier);
          try {
            await renderer.compileAsync(view.scene, view.camera);
          } catch {
            // Sin compilación paralela: se compila en el primer cuadro
          }
          building.delete(anchor);
          if (!anchor.isConnected || !anchor.dataset.stageView) {
            view.dispose();
            return;
          }
          mounted.set(anchor, { name, view, w: 0, h: 0, visible: false, principle: null });
          anchor.dataset.stageReady = "";
          visibility.observe(anchor);
          dirty = true;
        }, 0);
      }
    },
    /** Acción sobre la vista de un ancla ("heal", "celebrate", o la pose de la sección). */
    action(anchor, name) {
      mounted.get(anchor)?.view.action(name);
    },
    /** Easter eggs: el Konami abre la cápsula; cualquiera hace celebrar a los acompañantes. */
    egg(kind) {
      for (const item of mounted.values()) {
        if (kind === "konami" || item.name === "companion" || item.name === "xanat")
          item.view.action("celebrate");
      }
    },
    setTeacher(on) {
      teacher = on;
    },
  };
}
