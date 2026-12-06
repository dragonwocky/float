import type { JSX } from "@solidjs/web";
import { For } from "solid-js";

import { proseListClass } from "../styles";
import type { Class } from "../types";

// points in prose, set as Text is; not for rows of things, which are a List. its items are its
// children, as an array: <Bulleted>{["One", <>Two</>]}</Bulleted>
export default function Bulleted(props: { children: JSX.Element[]; class?: Class }) {
  return (
    <ul class={[proseListClass, "list-disc", props.class]}>
      <For each={props.children}>{(item) => <li class="pl-1">{item}</li>}</For>
    </ul>
  );
}
