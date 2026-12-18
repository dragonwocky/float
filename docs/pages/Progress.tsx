import type { Doc } from "../client/docs";

export default {
  group: "Progress",
  description: "Shows how far along something is, e.g. an upload, with its value beside its label.",
  summary:
    "Use it for how far along a task is, e.g. an upload or a setup's steps, leaving `value` out while that's unknown. It's always the accent: say how the task went beside it, e.g. in a Notice or a toast. For how much of something is used, e.g. storage, use a Meter; to set a number, a Slider.",
} satisfies Doc;
