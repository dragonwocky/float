import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description:
    "A value kept out of sight, e.g. an API key, read rather than edited: dots until it's revealed with its button.",
  summary:
    "Use it to show values that grant access, e.g. a service's keys on a settings page, to reveal and copy. It's kept to a line, so revealing it moves nothing around it. To edit one, use a SecretInput.",
  props: [
    {
      name: "label",
      type: "string",
      description: 'What it is, naming its button, e.g. "Stripe key".',
    },
    { name: "value", type: "string", description: "What it hides." },
    {
      name: "revealed",
      type: "boolean",
      description:
        "Shown, e.g. by a button that reveals every one. Leave it undefined for its own button to decide.",
    },
    {
      name: "setRevealed",
      type: "(revealed: boolean) => void",
      description: "Called when its button is pressed.",
    },
    {
      name: "revealable",
      type: "boolean",
      default: "true",
      description: "`false` leaves out its button, e.g. where a button reveals every one.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
