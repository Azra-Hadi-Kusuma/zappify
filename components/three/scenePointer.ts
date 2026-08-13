export const scenePointer = {
  x: 0,
  y: 0,
};

export function initScenePointer(): (() => void) | undefined {
  if (typeof window === "undefined") return undefined;
  const onMove = (e: PointerEvent) => {
    scenePointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    scenePointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  return () => window.removeEventListener("pointermove", onMove);
}
