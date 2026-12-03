import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "A field for text that may run to several lines.",
  enforces: [
    "It looks and labels like an Input.",
    "It grows as it's typed into, up to a limit, then scrolls, as the Editor does.",
  ],
  props: [
    { name: "label", type: "string", description: "What to write." },
    { name: "hideLabel", type: "boolean", description: "For screen readers only." },
    { name: "value", type: "string", description: "What's in it." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called as it's typed into.",
    },
    { name: "error", type: "string", description: "What's wrong with it." },
    { name: "placeholder, name, required", type: "", description: "As on `<textarea>`." },
    { name: "class", type: "Class", description: "On the `<textarea>`." },
  ],
  accessibility: [
    "As Input: labelled, with errors described and announced.",
    "It's as tall as what's in it, so nothing's hidden until it reaches its limit, and there's no handle to drag.",
  ],
} satisfies Doc;
