import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Several fields under one name, e.g. an address's, or a set of checkboxes.",
  summary:
    "Use it for fields that are answered together, e.g. the parts of an address, or checkboxes and switches that pick from one list. Its legend is a heading, set apart from its fields' labels, and its hint and error are about them all. For one choice of several, use Radios or Segmented, which are a single field.",
} satisfies Doc;
