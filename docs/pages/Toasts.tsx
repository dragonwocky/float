import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "Says what just happened, in the corner, until it's closed.",
  imports: 'import { Toasts, toast } from "@dragonwocky/sparks";',
  design: ["Toasts stay until closed, newest last.", "Each tone but neutral has a Notice's icon."],
  props: [
    {
      name: "toast(message, tone?)",
      type: '(string, "neutral" | "info" | "success" | "warning" | "danger") => void',
      description: "Shows a toast. Render `<Toasts />` once, in the app's shell.",
    },
    { name: "class", type: "Class", description: "On `<Toasts />`, its region, e.g. to move it." },
  ],
  semantics: [
    "Each is announced as it appears, with `ariaNotify` or a live region; danger ones interrupt.",
    "In a region named Notifications, which doesn't take focus; closing a focused toast moves focus to the next, or back to where it was.",
  ],
  dos: ["Show what a toast says somewhere on the page too, e.g. the saved item in its list."],
  donts: [
    "Don't raise one while a Modal is open, or for an error that must be fixed: use a Notice or the form's error.",
  ],
} satisfies Doc;
