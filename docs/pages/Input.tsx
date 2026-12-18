import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field for a line of text, with its label and any error.",
  summary:
    "Use it for a line of text, or a number, a date or a colour; use Textarea for more than a line. Set `autocomplete` on personal details, so browsers can fill them, and check values with `validate` or the browser's own checks rather than computing `error` as it's typed. A prefix or suffix isn't read with the label, so put a unit that matters in the label too, e.g. \"Price (AUD)\"; give a Button or a Spinner in one its own `label`. Disable a Button in one rather than hiding it: a prefix or suffix that renders nothing redraws the field without its box, so it loses focus as it's typed in. A disabled Button can't be focused, so its label isn't read either: say why it's disabled nearby, e.g. in the `hint`. Give a colour `setValue`, so its swatch follows what's picked.",
} satisfies Doc;
