import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "The words float shows and reads out itself, in an app's own language.",
  summary:
    "Float's components name their own buttons and regions, e.g. Close, Previous month and Loading, in English. Wrap the app, or any part of it, in `Strings` with the words to use instead: any left out are the ones around it, or English. Words that take a value, e.g. a page's number, are functions.",
  imports: 'import { english, Strings } from "@dragonwocky/float";',
  props: [
    {
      name: "Strings",
      type: "Component<{ value: Partial<Strings> }>",
      description: "Sets the words float uses inside it; can be nested, e.g. for one section.",
    },
    {
      name: "english",
      type: "Strings",
      description: "Every word, in English, as the defaults: a list of what can be set.",
    },
    {
      name: "useStrings",
      type: "() => Strings",
      description: "The words in use where it's called, for an app's own components.",
    },
  ],
} satisfies Doc;
