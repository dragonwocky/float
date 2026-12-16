import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "A message about a page or section, shown in place for as long as it's true.",
  summary:
    "Use it for what stays true until something changes, e.g. a read-only page or a failed sync, with a `tone` for how much it matters; use a toast for what just happened.",
  imports: 'import { Notice, type Tone } from "@dragonwocky/float";',
  props: [
    {
      name: "tone",
      type: '"neutral" | "info" | "success" | "warning" | "danger"',
      default: '"info"',
      description: "How much it matters.",
    },
    { name: "title", type: "string", description: "The message in a few words." },
    {
      name: "bleed",
      type: "boolean",
      default: "false",
      description:
        "Mark the body as a bleed context: Float's Table, List, TableEditor, Code and CodeEditor can extend to the notice's inner edges; other children stay within its padding.",
    },
    {
      name: "dismissable",
      type: "boolean",
      default: "false",
      description:
        "With a close button, as a toast has, which hides it, e.g. for news that's read once.",
    },
    {
      name: "onDismiss",
      type: "() => void",
      description: "Called as it's dismissed, e.g. to remember not to show it again.",
    },
    {
      name: "live",
      type: "boolean",
      default: "false",
      description:
        "Announced as it appears, e.g. a sync that just failed: a `danger` one interrupts, others wait. Without it, it's read where it's reached, as any text is, for one that's there from the start.",
    },
    { name: "children", type: "JSX.Element", description: "More detail, and what to do about it." },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
