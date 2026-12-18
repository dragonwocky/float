import { Editor, RichEditor } from "@dragonwocky/float";

// short, and as wide as its toolbar
export default function Preview() {
  return (
    <Editor label="Post" class="w-150">
      <RichEditor
        value={
          "## What's new\n\nDeploys are **twice as fast**.\n\n- Builds are cached\n- Logs stream live\n"
        }
      />
    </Editor>
  );
}
