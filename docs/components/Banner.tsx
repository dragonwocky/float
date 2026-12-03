import type { Doc } from "../src/docs";

export default {
  group: "Status",
  description: "A message about a page or section, shown in place for as long as it's true.",
  imports: 'import Banner, { type Tone } from "sparks/Banner";',
  enforces: [
    "Each tone has its own icon, so it's told apart by more than colour.",
    "Its icon centres on the first line of its title.",
  ],
  props: [
    {
      name: "tone",
      type: '"info" | "success" | "warning" | "danger"',
      default: '"info"',
      description: "How much it matters.",
    },
    { name: "title", type: "string", description: "The message in a few words." },
    { name: "children", type: "JSX.Element", description: "More detail, and what to do about it." },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  accessibility: [
    "A danger banner is an alert, so one that appears is read at once; others are a status, read politely.",
    "A banner already there when the page loads isn't announced: it's read where it sits.",
  ],
  dos: [
    "Use it for what stays true until something changes, e.g. a read-only page; use a toast for what just happened.",
  ],
} satisfies Doc;
