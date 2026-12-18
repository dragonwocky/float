import type { Doc } from "../client/docs";

export default {
  description: "A field for a line of text, with its label and any error.",
  summary:
    "Use it for a line of text, a number or a colour. For a date or a time, use DateInput or TimeInput, and for more than a line, Textarea.\n\nSet `autocomplete` on personal details, so browsers can fill them. Check values with `validate` or the browser's own checks, rather than setting `error` as it's typed. Give a colour `setValue`, so its swatch follows what's picked.\n\nA prefix or suffix isn't read with the label, so put a unit that matters in the label too, e.g. \"Price (AUD)\", and give a Button or Spinner in one its own `label`. Disable a Button there rather than hiding it, as a prefix or suffix that draws nothing redraws the field, losing its focus. A disabled Button can't be focused, so say why it's disabled nearby, e.g. in the `hint`.",
} satisfies Doc;
