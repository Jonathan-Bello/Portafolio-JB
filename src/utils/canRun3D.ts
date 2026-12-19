// Decide si vale la pena montar una escena 3D: sin WebGL2, con "reducir movimiento",
// ahorro de datos, poca memoria o pocos núcleos se queda la versión estática.
export function canRun3D(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return false;
  if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 2) return false;
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/** Evento global de los easter eggs: "konami" o "logo". */
export const EGG_EVENT = "jb:egg";
export type EggKind = "konami" | "logo";

/** Modo profesor (easter egg: escribir "profe"): muestra el principio de animación de cada vista. */
export const TEACHER_EVENT = "jb:teacher";
export const TEACHER_KEY = "jb:teacher";
