import type { Doc } from "../src/docs";

export default {
  group: "Status",
  description: "Says what just happened, in the corner, until it's closed.",
  imports: 'import Toasts, { toast } from "sparks/Toast";',
  enforces: [
    "Toasts stay until closed, so none vanish before they're read.",
    "They appear in one place, above the page, newest last.",
    "Each tone but neutral has the icon a Notice of that tone has.",
  ],
  props: [
    {
      name: "toast(message, tone?)",
      type: '(string, "neutral" | "info" | "success" | "warning" | "danger") => void',
      description: "Shows a toast. Render `<Toasts />` once, in the app's shell.",
    },
    { name: "class", type: "Class", description: "On `<Toasts />`, its region, e.g. to move it." },
  ],
  accessibility: [
    "Each is announced as it appears, with `ariaNotify` where the browser has it, or a live region; danger ones interrupt.",
    "They're in a region named Notifications, which doesn't take focus. Its Close buttons are reached with Tab.",
    "Closing a focused toast moves focus to the next, or back to where it was.",
  ],
  dos: ["Show what a toast says somewhere on the page too, e.g. the saved item in its list."],
  donts: [
    "Don't raise one while a Modal is open, or for an error that must be fixed: use a Notice or the form's error.",
  ],
} satisfies Doc;
