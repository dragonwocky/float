import type { JSX } from "@solidjs/web";

// what a component's class prop takes: a string, an array or an object of them
type Class = JSX.ElementAttributes<HTMLElement>["class"];

// a status, each with its own colour, shared by StatusDot, Badge, Banner and Toast
type Tone = "neutral" | "info" | "success" | "warning" | "danger";

export type { Class, Tone };
