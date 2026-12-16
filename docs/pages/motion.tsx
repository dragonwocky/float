import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "How long things take to move, and reduced motion, for the device or the app.",
  summary:
    "Float's transitions and animations take their lengths and easings from CSS variables, which can be set after importing float, as its colours can; Tailwind's `transition` classes default to the moderate length. Add `reduce-motion` to the root for an in-app setting: the lengths are zeroed, and Tailwind's `motion-safe:` and `motion-reduce:` follow it as they do the device's setting. For animations run from script, use `duration`.",
  imports: 'import { duration } from "@dragonwocky/float";',
  props: [
    {
      name: "duration",
      type: "(ms: number) => number",
      description:
        "An animation's length, or 0 when reduced motion is asked for, by the device or with `reduce-motion` on the root.",
    },
    {
      name: "--fl-duration-instant",
      type: "CSS variable",
      default: "75ms",
      description: "A press, e.g. a Button shrinking under the pointer.",
    },
    {
      name: "--fl-duration-fast",
      type: "CSS variable",
      default: "100ms",
      description: "A popup opening, e.g. a Menu or a Tooltip.",
    },
    {
      name: "--fl-duration-moderate",
      type: "CSS variable",
      default: "150ms",
      description: "A Modal, a toast or a tick appearing; Tailwind's `transition` classes.",
    },
    {
      name: "--fl-duration-slow",
      type: "CSS variable",
      default: "300ms",
      description: "A Progress or Meter's bar filling.",
    },
    {
      name: "--fl-ease, --fl-ease-out, --fl-ease-in-out, --fl-ease-snap",
      type: "CSS variable",
      description:
        "How they ease: `ease`, `ease-out` and `ease-in-out`, and quick in the middle for a mark that pops in, e.g. a Checkbox's tick.",
    },
    {
      name: "reduce-motion",
      type: "class",
      description:
        "On the root, for an in-app setting: nothing moves, as with the device's `prefers-reduced-motion`.",
    },
  ],
} satisfies Doc;
