import type { Doc } from "../client/docs";

export default {
  description: "What a Field gives the control inside it, to spread onto it.",
  summary:
    "Spread it onto your own control, so its label is for it and its hint and error describe it.",
  imports: 'import type { Control } from "@dragonwocky/float";',
} satisfies Doc;
