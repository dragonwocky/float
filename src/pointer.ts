import type { Point } from "./spread";

// where a contextmenu event was, or nothing if a key opened it
const pointerAt = (event: MouseEvent): Point | undefined =>
  // some browsers only say which button, and a long press is only told by its type
  event.button === 2 || ["mouse", "pen", "touch"].includes((event as PointerEvent).pointerType)
    ? { x: event.clientX, y: event.clientY }
    : undefined;

export { pointerAt };
