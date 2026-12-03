import type { JSX } from "@solidjs/web";

// what a component's class prop takes: a string, an array or an object of them
type Class = JSX.ElementAttributes<HTMLElement>["class"];

export type { Class };
