import { Editor } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function FormattedText() {
  const [message, setMessage] = createSignal("");
  return (
    <Editor
      mode="rich"
      label="Message"
      placeholder="Write to your team"
      hint="Type # for a heading, - for a list or > for a quote."
      value={message()}
      setValue={setMessage}
    />
  );
}
