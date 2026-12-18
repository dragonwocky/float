import type { Doc } from "../client/docs";

export default {
  group: "Choices",
  description: "Picks one, or any number, of a list of options, filtered by typing.",
  summary:
    "Use it for six or more options, or to pick any number with `values`; show fewer as Radios. Past a dozen options, typing filters them; fewer jump to what's typed, as a native select does. A multi-select's `clearTo` sets what Clear restores.",
} satisfies Doc;
