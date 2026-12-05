import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Files chosen by dropping them on it, or by clicking it to browse.",
  enforces: [
    "It's outlined in dashes, which turn the accent colour while files are dragged over it.",
    "Chosen files are listed under it, each with a thumbnail if it's an image, its size and a button to remove it.",
  ],
  props: [
    { name: "label", type: "string", description: "What to upload." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    { name: "files", type: "File[]", description: "The files chosen." },
    {
      name: "setFiles",
      type: "(files: File[]) => void",
      description: "Called as files are added or removed.",
    },
    {
      name: "accept",
      type: "string",
      description:
        'The types it takes, e.g. "image/*,.pdf". Dropped files of other types are left out.',
    },
    {
      name: "multiple",
      type: "boolean",
      description: "Takes any number, added to those already chosen, rather than one.",
    },
    {
      name: "compact",
      type: "boolean",
      description: "A button-sized zone, e.g. for a logo or an import, rather than a large one.",
    },
    {
      name: "hint",
      type: "string",
      description: "How to fill it in, under it until there's an error.",
    },
    {
      name: "error",
      type: "string",
      description: "What's wrong with it and how to fix it, in place of its hint.",
    },
    { name: "name", type: "string", description: "The name its files are submitted with." },
    {
      name: "disabled",
      type: "boolean",
      description: "Fades it to half, and keeps the files chosen.",
    },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
  accessibility: [
    "It's a native file input, hidden behind the zone, so it's reached with Tab and opened with Enter or Space.",
    "Its focus is shown around the zone.",
    "Each remove button is named after its file.",
  ],
  dos: ["Say which types and sizes it takes in its hint.", "Check files where they're received."],
} satisfies Doc;
