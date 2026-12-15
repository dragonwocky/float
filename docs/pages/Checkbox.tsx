import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Turns one option on or off, or picks any number from a few.",
  summary:
    "Use it for choices saved with a form, alone or a few from a list; use Switch for a setting that applies at once, and Radios when only one can be picked. Set `mixed` on one whose options below it are only partly checked.",
  props: [
    { name: "label", type: "string", description: "What checking it means." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    { name: "checked", type: "boolean", description: "Whether it's checked." },
    {
      name: "mixed",
      type: "boolean",
      description:
        "Half-ticked: filled, without a tick, e.g. a checkbox that selects all when only some are. Clicking it checks it.",
    },
    {
      name: "setChecked",
      type: "(checked: boolean) => void",
      description: "Called when it's toggled.",
    },
    { name: "name", type: "string", description: "The name submitted with a form." },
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
    { name: "disabled", type: "boolean", description: "Fades it to half, with its label." },
    { name: "class", type: "Class", description: "On its label." },
  ],
} satisfies Doc;
