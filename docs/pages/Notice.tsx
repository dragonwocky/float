import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "A message about a page or section, shown in place for as long as it's true.",
  imports: 'import { Notice, type Tone } from "@dragonwocky/float";',
  design: ["Each tone but neutral has its own icon, so it's told apart by more than colour."],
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
    { name: "children", type: "JSX.Element", description: "More detail, and what to do about it." },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  semantics: [
    "A danger notice is an alert, read at once if it appears; others are a status. One there when the page loads is read where it sits.",
  ],
  dos: [
    "Use it for what stays true until something changes, e.g. a read-only page; use a toast for what just happened.",
  ],
} satisfies Doc;
