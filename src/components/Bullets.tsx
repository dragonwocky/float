import type { JSX } from "@solidjs/web";
import { For } from "solid-js";

import { proseItemClass, proseListClass } from "../styles";
import type { Class } from "../types";

// points in prose, set as Text is; not for rows of things, which are a List. its items are its
// children, as an array: <Bullets>{["One", <>Two</>]}</Bullets>
export default function Bullets(props: { children: JSX.Element[]; class?: Class }) {
  return (
    <ul role="list" class={[proseListClass, props.class]}>
      <For each={props.children}>
        {(item) => (
          <li class={[proseItemClass, "pl-4 -indent-4 before:w-4 before:content-['•'_/_'']"]}>
            {item}
          </li>
        )}
      </For>
    </ul>
  );
}
