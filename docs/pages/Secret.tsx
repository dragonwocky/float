import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description:
    "A value kept out of sight, e.g. an API key, read rather than edited: dots until it's revealed with its button.",
  summary:
    "Use it to show values that grant access, e.g. a service's keys on a settings page, to reveal and copy. It's kept to a line, so revealing it moves nothing around it. To edit one, use a SecretInput.",
} satisfies Doc;
