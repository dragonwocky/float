import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "Types the components share, for your own built on them.",
  imports: 'import type { Class, Tone } from "sparks";',
  props: [
    {
      name: "Class",
      type: "string | string[] | Record<string, boolean>",
      description: "What every `class` prop takes, as Solid's `class` does.",
    },
    {
      name: "Tone",
      type: '"neutral" | "info" | "success" | "warning" | "danger"',
      description: "A status, each with its own colour, shared by Dot, Badge, Notice and Toasts.",
    },
  ],
} satisfies Doc;
