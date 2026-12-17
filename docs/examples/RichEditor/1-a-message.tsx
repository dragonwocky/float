import { RichEditor, type RichText } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function AMessage() {
  const [message, setMessage] = createSignal<RichText>();
  return (
    <RichEditor
      label="Message"
      placeholder="Write to your team"
      hint="Type # for a heading, - for a list or > for a quote."
      value={message()}
      setValue={setMessage}
    />
  );
}
