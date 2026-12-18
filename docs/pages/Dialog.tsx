import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description: "A form in a Modal, with its title and actions, e.g. to rename or confirm a delete.",
  summary:
    "Use it for a short task that must be finished or cancelled before going on, e.g. confirming a delete or a small form; use a Modal for anything that isn't a form. Its title says what it does, its `description` any consequence, e.g. what's lost, and its actions end it: a submit Button, and a reset one to cancel. `onSubmit` returning something truthy closes it, as its close button does.",
} satisfies Doc;
