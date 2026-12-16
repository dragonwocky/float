import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "A Menu's items under a heading, as a Palette's sections are.",
  summary: "Use it in a Menu for items that belong together, named by their `label`.",
  props: [
    { name: "label", type: "string", description: "Its heading." },
    { name: "children", type: "JSX.Element", description: "Its items: Buttons." },
  ],
} satisfies Doc;
