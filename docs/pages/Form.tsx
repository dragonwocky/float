import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Fields with a row of actions, which waits for what's submitted to be saved.",
  summary:
    "Use it around fields with a row of actions, e.g. Save and Cancel: `onSubmit` can wait for what's submitted to be saved, and its actions can't be pressed again until it is. Space what's in it with Stacks, as in its example.",
  props: [
    { name: "children", type: "JSX.Element", description: "Its fields." },
    {
      name: "actions",
      type: "JSX.Element",
      description:
        'Its buttons: a submit Button, and any others with `type="button"`, or `"reset"`, which clears it and closes the Dialog or Modal it\'s in, e.g. to cancel.',
    },
    {
      name: "onSubmit",
      type: "(event) => unknown",
      description:
        "Saves it. Returns, or resolves to, something truthy when it's done, which closes the Dialog or Modal it's in and resets it.",
    },
    { name: "class", type: "Class", description: "On its `<form>`." },
  ],
} satisfies Doc;
