import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Fields with a row of actions, which waits for what's submitted to be saved.",
  design: [
    "What's in it is spaced by Stack's `group` gap; a heading and its description go together in a Stack of `related`.",
    "Its actions sit in a bordered footer.",
    "While submitting, its actions pulse and can't be pressed.",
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
  semantics: ["A `<form>`, `aria-busy` while submitting."],
  dos: ["Put the submit button last, as the accent button."],
} satisfies Doc;
