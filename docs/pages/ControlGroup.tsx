import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "Buttons and fields joined into one, for controls that belong together.",
  summary:
    "Use it to join controls that belong together, e.g. export formats, text alignment, or a search with its scope. Give its buttons one variant, so they read as one control.",
  imports: 'import { ControlGroup } from "@dragonwocky/float";',
} satisfies Doc;
