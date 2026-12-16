import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description: "A form in a Modal, with its title and actions, e.g. to rename or confirm a delete.",
  summary:
    "Use it for a short task that must be finished or cancelled before going on, e.g. confirming a delete or a small form; use a Modal for anything that isn't a form. Its title says what it does, its `description` any consequence, e.g. what's lost, and its actions end it: a submit Button, and a reset one to cancel. `onSubmit` returning something truthy closes it, as its close button does.",
  props: [
    { name: "open", type: "boolean", description: "Whether it's shown." },
    {
      name: "title",
      type: "string",
      description: 'Its heading, and what it\'s announced as, e.g. "Rename document".',
    },
    {
      name: "description",
      type: "JSX.Element",
      description: "Under its title: what follows from it, e.g. what can't be undone.",
    },
    {
      name: "onClose",
      type: "(event) => void",
      description:
        "Called on Escape, a click outside, its close button, cancelling, or a submit that's done. Set `open` to false here.",
    },
    {
      name: "onSubmit",
      type: "(event) => unknown",
      description: "As a Form's: returns, or resolves to, something truthy when it's done.",
    },
    {
      name: "actions",
      type: "JSX.Element",
      description: 'Its buttons: a submit Button, and a `type="reset"` one to cancel.',
    },
    {
      name: "size",
      type: '"large"',
      description: "672px wide, rather than 512px, for what's too wide for a form, e.g. a table.",
    },
    {
      name: "dismissable",
      type: "boolean",
      default: "true",
      description:
        "False, e.g. where an action must be chosen, it has no close button, and a click outside or Escape doesn't close it: only its actions do. It's then announced as an alert dialog.",
    },
    { name: "children", type: "JSX.Element", description: "Its fields." },
    { name: "class", type: "Class", description: "On its panel." },
  ],
} satisfies Doc;
