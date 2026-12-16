import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Files chosen by dropping them on it, or by clicking it to browse.",
  summary:
    "Use it to choose files to upload, by dropping them on it or clicking it to browse. Chosen files are listed under it, each with a remove button.",
  props: [
    { name: "label", type: "string", description: "What to upload." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    {
      name: "optional",
      type: "boolean",
      default: "false",
      description:
        'Says it can be left empty, with "Optional" after the label; mark the fewer of required and optional fields.',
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
      name: "variant",
      type: '"compact"',
      description:
        "`compact`: a button-sized zone, e.g. for a logo or an import, rather than a large one.",
    },
    {
      name: "hint",
      type: "string",
      description: "How to fill it in, under it, kept with an error.",
    },
    {
      name: "error",
      type: "string",
      description: "What's wrong with it and how to fix it, under its hint.",
    },
    { name: "name", type: "string", description: "The name its files are submitted with." },
    {
      name: "disabled",
      type: "boolean",
      description: "Fades it to half, and keeps the files chosen.",
    },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
} satisfies Doc;
