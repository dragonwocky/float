import type { Doc } from "../client/docs";

export default {
  group: "Progress",
  description: "An icon that spins while something loads.",
  summary:
    "Use it for a wait that's short or of unknown length, e.g. in a button while it saves; use Progress when how far along it is is known, and Skeleton while a page's content loads. It takes the size and colour of the text around it.",
  imports: 'import { Spinner } from "@dragonwocky/float";',
} satisfies Doc;
