import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "A field for text that may run to several lines.",
  enforces: [
    "It looks and labels like an Input.",
    "It grows as it's typed into, up to a limit, and can be resized taller.",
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
    "It keeps its resize handle, so people can make it larger.",
  ],
} satisfies Doc;
