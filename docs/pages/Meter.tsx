import type { Doc } from "../client/docs";

export default {
  group: "Progress",
  description:
    "A measure within a known range, e.g. disk use or a quota, with its value beside its label.",
  summary:
    "Use it for how much of something is used or left, e.g. storage or a plan's seats, rather than how far along a task is, which is Progress; it can't be set, as a Slider can. Give it `low`, `high` and `optimum`, as a native meter, and it's green in the best range, yellow next to it and red across from it; without them, it's the accent.",
} satisfies Doc;
