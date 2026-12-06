import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "Someone's picture, or their initial until it loads or if it fails.",
  enforces: [
    "It's a line tall, so it centres on the first line of the text beside it, as an Icon does.",
    "Their initial shows under the picture, so a picture that's missing or fails to load leaves the initial, not a broken image.",
  ],
  props: [
    { name: "name", type: "string", description: "Their name, whose initial it shows." },
    { name: "picture", type: "string", description: "Their picture's URL." },
    {
      name: "labelled",
      type: "boolean",
      default: "false",
      description: "Read out by their name, for when it isn't beside it, e.g. alone in a cell.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: [
    "It's hidden from screen readers, as their name is beside it; `labelled`, it's an image named by their name.",
    "Its picture is loaded without a referrer, so its host isn't told which page shows it.",
  ],
  dos: ["Put their name beside it, or make it `labelled`."],
} satisfies Doc;
