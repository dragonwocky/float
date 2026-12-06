import type { JSX } from "@solidjs/web";
import { For } from "solid-js";

import { proseListClass } from "../styles";
import type { Class } from "../types";

// steps in prose, to be done in order, set as Bulleted is
export default function Numbered(props: { children: JSX.Element[]; class?: Class }) {
  return (
    <ol class={[proseListClass, "list-decimal marker:tabular-nums", props.class]}>
      <For each={props.children}>{(item) => <li class="pl-1">{item}</li>}</For>
    </ol>
  );
}
