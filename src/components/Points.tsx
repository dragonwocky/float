import { dynamic, type JSX } from "@solidjs/web";
import { For } from "solid-js";

import { proseItemClass, proseListClass } from "../styles";
import type { Class } from "../types";

// points in prose, set as Text is; not for rows of things, which are a List. its items are its
// children, as an array: <Points>{["One", <>Two</>]}</Points>
export default function Points(props: {
  children: JSX.Element[];
  // numbered, as steps to be done in order
  ordered?: boolean;
  class?: Class;
}) {
  const List = dynamic(() => (props.ordered ? "ol" : "ul"));
  return (
    <List role="list" class={[proseListClass, props.class]}>
      <For each={props.children}>
        {(item) => (
          <li
            class={[
              proseItemClass,
              props.ordered
                ? "pl-6 -indent-6 tabular-nums before:w-6 before:content-[counter(list-item)_'.']"
                : "pl-4 -indent-4 before:w-4 before:content-['•'_/_'']",
            ]}
          >
            {item}
          </li>
        )}
      </For>
    </List>
  );
}
