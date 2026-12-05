import type { JSX } from "@solidjs/web";
import { For } from "solid-js";

import type { Class } from "../types";

// a list in prose, e.g. steps or points, set as Text is; not for rows of things, which are a List
// its items are its children, as an array: <Bullets>{["One", <>Two</>]}</Bullets>
export default function Bullets(props: {
  children: JSX.Element[];
  // numbered, for steps in order
  numbered?: boolean;
  class?: Class;
}) {
  const items = () => <For each={props.children}>{(item) => <li class="pl-1">{item}</li>}</For>,
    style = () => [
      "max-w-prose pl-5 space-y-2 text-sm text-pretty marker:text-sp-subtle",
      props.numbered ? "list-decimal marker:tabular-nums" : "list-disc",
      props.class,
    ];
  return props.numbered ? <ol class={style()}>{items()}</ol> : <ul class={style()}>{items()}</ul>;
}
