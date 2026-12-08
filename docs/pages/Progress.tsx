import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "Shows how far along something is, e.g. an upload, with its value beside its label.",
  design: [
    "Drawn as a Slider's track, filled with the accent colour unless given a tone, and as tall, so the two line up.",
    "Its value shows beside its label, as a percentage unless it's formatted.",
    "It glides up to each new value, unless reduced motion is preferred, and snaps back down, e.g. on a reset.",
    "In forced colours mode its fill is drawn in the system's highlight colour.",
  ],
  props: [
    { name: "label", type: "string", description: "What's in progress." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    { name: "value", type: "number", description: "How far along it is." },
    { name: "max", type: "number", default: "100", description: "Its value when done." },
    {
      name: "format",
      type: "(value: number) => string",
      description: 'How its value is written, e.g. "3 of 8".',
    },
    {
      name: "tone",
      type: '"accent" | "neutral" | "info" | "success" | "warning" | "danger"',
      default: '"accent"',
      description: "Its fill's colour. Say what a status means in its label, hint or value too.",
    },
    { name: "hint", type: "string", description: "More about it, under it." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
  semantics: [
    "A native `<progress>`, unseen, named by its label, under the bar drawn for it; a formatted value is read as written, with `aria-valuetext`.",
  ],
  dos: ["Use it when how far along something is can be measured; otherwise, use a Skeleton."],
  donts: ["Don't use it for a value that isn't progress, e.g. storage used: write it as text."],
} satisfies Doc;
