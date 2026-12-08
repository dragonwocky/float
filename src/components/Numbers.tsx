import type { JSX } from "@solidjs/web";
import { For } from "solid-js";

import { proseItemClass, proseListClass } from "../styles";
import type { Class } from "../types";

// steps in prose, to be done in order, set as Bullets is
export default function Numbers(props: { children: JSX.Element[]; class?: Class }) {
  return (
    <ol role="list" class={[proseListClass, props.class]}>
      <For each={props.children}>
        {(item) => (
          <li
            class={[
              proseItemClass,
              "pl-6 -indent-6 tabular-nums before:w-6 before:content-[counter(list-item)_'.']",
            ]}
          >
            {item}
          </li>
        )}
      </For>
    </ol>
  );
}
