import { Link } from "@dragonwocky/float";
import { For } from "solid-js";

type Piece = { text: string; code?: boolean; href?: string };

// split's groups land between the text it splits: [text, label, href, text, …]
const linked = (text: string): Piece[] =>
  text
    .split(/\[([^\]]+)\]\(([^)]+)\)/)
    .flatMap((part, i, all) =>
      i % 3 === 0 ? [{ text: part }] : i % 3 === 1 ? [{ text: part, href: all[i + 1] }] : [],
    );

// a sentence from a doc, whose `backticked` parts are code and [text](href) parts are links
export default function Prose(props: { text: string }) {
  const pieces = () =>
    props.text
      .split("`")
      .flatMap((part, i) => (i % 2 === 1 ? [{ text: part, code: true }] : linked(part)));
  return (
    <For each={pieces()}>
      {(piece) =>
        piece.code ? (
          <code>{piece.text}</code>
        ) : piece.href ? (
          <Link href={piece.href}>{piece.text}</Link>
        ) : (
          piece.text
        )
      }
    </For>
  );
}
