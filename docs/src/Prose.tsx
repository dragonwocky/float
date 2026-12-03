import { For } from "solid-js";

// a sentence from a doc, whose `backticked` parts are code
export default function Prose(props: { text: string }) {
  return (
    <For each={props.text.split("`").map((part, i) => ({ part, code: i % 2 === 1 }))}>
      {(piece) => (piece.code ? <code>{piece.part}</code> : piece.part)}
    </For>
  );
}
