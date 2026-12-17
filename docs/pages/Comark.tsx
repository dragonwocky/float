import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Comark, which is Markdown with components, drawn as float's text is.",
  summary:
    "Use it to show text that people write, e.g. an article or a comment, in a RichEditor or as Markdown. Its `components` are the same as a RichEditor's, so each is described once and looks the same in both. The text needn't be trusted: scripts, styles and event handlers are left out, as is any HTML that isn't for text, and a component is given only the props it says it has, though it must check an address it's given itself.",
  imports: 'import { Comark, type EditorComponents } from "@dragonwocky/float";',
  props: [
    {
      name: "value",
      type: "string",
      description:
        "The text. As it changes, only the blocks that did are drawn again, so it can be shown beside an editor.",
    },
    {
      name: "components",
      type: "Record<string, EditorComponent>",
      description: "Your own, as on RichEditor. One that isn't here is drawn as what's inside it.",
    },
    { name: "class", type: "Class", description: "For size and position, e.g. `max-w-prose`." },
  ],
} satisfies Doc;
