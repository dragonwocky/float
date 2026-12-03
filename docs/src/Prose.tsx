import { For } from "solid-js";

// a sentence from a doc, whose `backticked` parts are code
export default function Prose(props: { text: string }) {
  return (
    <For each={props.text.split("`")}>{(part, i) => (i() % 2 ? <code>{part}</code> : part)}</For>
  );
}
