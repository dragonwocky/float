import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Fields with a row of actions, which waits for what's submitted to be saved.",
  enforces: [
    "Its actions sit in a footer, separated by a border, with corners concentric with a dialog around it.",
    "While submitting, its actions pulse and can't be pressed again.",
  ],
  props: [
    { name: "children", type: "JSX.Element", description: "Its fields." },
    {
      name: "actions",
      type: "JSX.Element",
      description:
        'Its buttons: a submit Button, and any others with `type="button"` or `"reset"`.',
    },
    {
      name: "onSubmit",
      type: "(event) => unknown",
      description:
        "Saves it. Returns, or resolves to, something truthy when it's done, which closes a Modal it's in and resets it.",
    },
    { name: "class", type: "Class", description: "On its `<form>`." },
  ],
  accessibility: [
    "It's a `<form>`, so Enter in a field submits it.",
    "It's `aria-busy` while submitting, and its actions are inert.",
  ],
  dos: ["Put the submit button last, as the accent button."],
} satisfies Doc;
