import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "Reduced motion, for the device or the app.",
  summary:
    "Each of float's transitions and animations lasts as long as suits what moves. It's only turned off by the device's `prefers-reduced-motion`, or by `reduce-motion` on the root for an in-app setting, which Tailwind's `motion-safe:` and `motion-reduce:` follow too.\n\nFades and colour changes stay, and a Spinner slows rather than stops. For animations run from script, use `duration`.",
  imports: 'import { duration } from "@dragonwocky/float";',
  exports: [
    {
      name: "duration",
      type: "(ms: number) => number",
      description:
        "An animation's length, or 0 when reduced motion is asked for, by the device or with `reduce-motion` on the root.",
    },
    {
      name: "reduce-motion",
      type: "class",
      description:
        "On the root, for an in-app setting: nothing moves, as with the device's `prefers-reduced-motion`.",
    },
  ],
} satisfies Doc;
