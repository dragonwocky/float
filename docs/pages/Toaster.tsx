import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "Says what just happened, in the corner, until it's closed.",
  summary:
    "Render it once, in the Shell, and call `toast(message)`, or one of its tones, e.g. `toast.success(message)`, to say what just happened, e.g. that a change was saved. Show what it says on the page too, e.g. the saved item in its list. Don't raise one while a Dialog or Modal is open, or for an error that must be fixed: use a Notice or the form's error.",
  imports: 'import { Toaster, toast } from "@dragonwocky/float";',
  props: [
    {
      name: "toast(message, options?)",
      type: "(string, { description?, dismissable? }) => () => void",
      description:
        "Shows a neutral toast, until it's closed; with a `description`, the message is its title. Returns what closes it, e.g. for one that's `dismissable: false`, with no close button, once what it's about has finished.",
    },
    {
      name: "toast.info, .success, .warning, .danger",
      type: "(string, { description?, dismissable? }) => () => void",
      description: "Shows one in that tone, with its icon.",
    },
    { name: "class", type: "Class", description: "On `<Toaster />`, its region, e.g. to move it." },
  ],
} satisfies Doc;
