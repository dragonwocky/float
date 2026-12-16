// an animation's length, or none when reduced motion is asked for, by the device or by
// .reduce-motion on the root
const duration = (ms: number) =>
  matchMedia("(prefers-reduced-motion: reduce)").matches
  || document.documentElement.classList.contains("reduce-motion")
    ? 0
    : ms;

export { duration };
