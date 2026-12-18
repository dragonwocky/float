import type { Doc } from "../client/docs";

export default {
  group: "Choices",
  description: "Turns one option on or off, or picks any number from a few.",
  summary:
    "Use it for choices saved with a form, alone or a few from a list; use Switch for a setting that applies at once, and Radios when only one can be picked. Set `mixed` on one whose options below it are only partly checked.",
} satisfies Doc;
