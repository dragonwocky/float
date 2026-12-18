import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description: "A form in a Modal, with its title and actions, e.g. to rename or confirm a delete.",
  summary:
    "Use it for a short task that must be finished or cancelled first, e.g. confirming a delete or a small form. For anything that isn't a form, use a Modal.\n\nIts title says what it does, its `description` what follows, e.g. what's lost, and its actions end it: a submit Button, and a reset one to cancel. `onSubmit` returning something truthy closes it, as its close button does.",
} satisfies Doc;
