import type { Doc } from "../client/docs";

export default {
  group: "Progress",
  description:
    "A measure within a known range, e.g. disk use or a quota, with its value beside its label.",
  summary:
    "Use it for how much of something is used or left, e.g. storage or seats. For how far along a task is, use Progress; to set a value, a Slider.\n\nGive it `low`, `high` and `optimum`, as a native meter, and it's green in the best range, yellow next to it and red across from it. Without them, it's the accent.",
} satisfies Doc;
