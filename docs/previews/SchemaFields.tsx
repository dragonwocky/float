import { blank, type Schema, SchemaFields } from "@dragonwocky/float";

const post = {
  title: { type: "text", label: "Title" },
  tone: {
    type: "choice",
    label: "Tone",
    control: "segmented",
    options: [
      { value: "info", label: "Info" },
      { value: "warning", label: "Warning" },
    ],
    default: "info",
  },
  draft: { type: "boolean", label: "Draft", default: true },
} as const satisfies Schema;

// a few fields, so they read at a card's size
export default function Preview() {
  return (
    <div class="w-80">
      <SchemaFields
        schema={post}
        value={{ ...blank(post), title: "Release notes" }}
        setValue={() => {}}
      />
    </div>
  );
}
