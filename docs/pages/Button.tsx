import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "Does something, or goes somewhere when given an `href`.",
  design: [
    "Its label is 14px, medium weight.",
    "Hover colours change at once, so they never lag the pointer.",
  ],
  props: [
    {
      name: "accent",
      type: "boolean",
      default: "false",
      description: "The main action of a view.",
    },
    {
      name: "href",
      type: "string",
      description: "Makes it a link, to go somewhere rather than do something.",
    },
    {
      name: "target",
      type: '"_blank"',
      description: "With an `href`, opens it in a new tab, e.g. another app's page.",
    },
    {
      name: "type",
      type: '"button" | "submit" | "reset"',
      default: '"submit" in a form',
      description: "Its role in a form. Without an `href`.",
    },
    { name: "onClick", type: "(event) => void", description: "What it does. Without an `href`." },
    { name: "disabled", type: "boolean", description: "Can't be pressed. Without an `href`." },
    {
      name: "shortcut",
      type: "string[]",
      description:
        'Its keys, shown in a tooltip and set as `aria-keyshortcuts`, e.g. `[mod, "K"]`.',
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  semantics: [
    "A `<button>`, or an `<a>` given an `href`.",
    "Its text is its name; for an icon alone, use an Action, which has a label.",
  ],
  dos: [
    "Use one accent button per view, for what people most often do there.",
    'Label it with what happens, e.g. "Save changes" rather than "OK".',
  ],
  donts: [
    "Don't disable a submit button to show a form isn't valid: let it be pressed, and show what's wrong.",
  ],
} satisfies Doc;
