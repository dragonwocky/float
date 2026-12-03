import type { Doc } from "../src/docs";

export default {
  group: "Actions",
  description: "Does something, or goes somewhere when given an `href`.",
  enforces: [
    "Its label is 14px and medium weight.",
    "Hover colours change at once, so the response never lags behind the pointer.",
    "Icons in it are wrapped in an Icon, which sizes them to its text.",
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
      name: "type",
      type: '"button" | "submit" | "reset"',
      default: '"submit" in a form',
      description: "Its role in a form. Without an `href`.",
    },
    { name: "onClick", type: "(event) => void", description: "What it does. Without an `href`." },
    { name: "disabled", type: "boolean", description: "Can't be pressed. Without an `href`." },
    {
      name: "shortcut",
      type: "{ keys, aria }",
      description: "Its keyboard shortcut, shown in a tooltip, e.g. from `sparks/shortcuts`.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  accessibility: [
    "It's a `<button>`, or an `<a>` with an `href`, so it's reached with Tab and pressed with Enter, and Space for a button.",
    "Its text is its name: one that's only an icon is an IconButton, which has a label.",
    "A disabled button can't be focused, so say why an action isn't available nearby, rather than only in the button.",
  ],
  dos: [
    "Use one accent button per view, for what people most often do there.",
    'Label it with what happens, e.g. "Save changes" rather than "OK".',
  ],
  donts: [
    "Don't disable a submit button to show a form isn't valid: let it be pressed, and show what's wrong.",
  ],
} satisfies Doc;
