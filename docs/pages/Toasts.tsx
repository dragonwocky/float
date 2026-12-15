import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "Says what just happened, in the corner, until it's closed.",
  summary:
    "Render it once, in the Shell, and call `toast(message, tone, description)` to say what just happened, e.g. that a change was saved. Show what it says on the page too, e.g. the saved item in its list. Don't raise one while a Dialog or Modal is open, or for an error that must be fixed: use a Notice or the form's error.",
  imports: 'import { Toasts, toast } from "@dragonwocky/float";',
  props: [
    {
      name: "toast(message, tone?, description?)",
      type: '(string, "neutral" | "info" | "success" | "warning" | "danger", string) => void',
      description:
        "Shows a toast; with a description, the message is its title. Render `<Toasts />` once, in the app's shell.",
    },
    { name: "class", type: "Class", description: "On `<Toasts />`, its region, e.g. to move it." },
  ],
} satisfies Doc;
