import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "Respects reduced motion, for animations run from script.",
  imports: 'import { duration } from "@dragonwocky/float";',
  props: [
    {
      name: "duration",
      type: "(ms: number) => number",
      description: "An animation's length, or 0 when reduced motion is asked for.",
    },
  ],
  dos: ["Use Tailwind's `motion-reduce:` for animations written in CSS."],
} satisfies Doc;
