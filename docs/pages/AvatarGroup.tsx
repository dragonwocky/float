import type { Doc } from "../client/docs";

export default {
  group: "Images",
  description: "Avatars overlapping in a row, e.g. a project's members.",
  summary:
    "Use it for several people at once, e.g. who's in a project or on a call. Each Avatar is cut away where the next overlaps it, so it reads on any background; past `max`, how many more there are is shown. Its Avatars are a line tall.",
} satisfies Doc;
