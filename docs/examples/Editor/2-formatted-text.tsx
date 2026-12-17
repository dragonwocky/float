import { Editor, RichEditor } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function FormattedText() {
  const [message, setMessage] = createSignal("");
  return (
    <Editor
      label="Message"
      hint="Type / for a menu, # for a heading, - for a list or > for a quote."
    >
      <RichEditor placeholder="Write to your team" value={message()} setValue={setMessage} />
    </Editor>
  );
}
