import { Editor, RichEditor } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function ARichEditor() {
  const [post, setPost] = createSignal("## Release notes\n\nWhat's **new** this week.\n");
  return (
    <Editor label="Post">
      <RichEditor name="Post" value={post()} setValue={setPost} />
    </Editor>
  );
}
