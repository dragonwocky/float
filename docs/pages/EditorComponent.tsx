import type { Doc } from "../client/docs";

export default {
  description: "One of your own components in a RichEditor's text.",
  summary:
    "Give a RichEditor, `fromComark` and Markdown an object of them as `components`, by the name each is written with: see [your own components](/quick-start/editors#components).",
  imports: 'import type { EditorComponent } from "@dragonwocky/float";',
} satisfies Doc;
