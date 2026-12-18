import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description:
    "A field for a value kept out of sight, e.g. an API key: dots until it's revealed with its button, or focused to edit it.",
  summary:
    "Use it for values that grant access, e.g. API keys and tokens stored for a service: it's hidden until it's revealed with its button or focused to edit, and without `setValue` it keeps what's typed itself, as an Input does. To show one that's read, not edited, use a Secret. Don't use it for the user's own password, which should be an Input with `type=\"password\"` and `autocomplete`, so password managers fill it.",
} satisfies Doc;
