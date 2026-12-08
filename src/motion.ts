// an animation's length, or none when reduced motion is asked for
const duration = (ms: number) => (matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms);

export { duration };
