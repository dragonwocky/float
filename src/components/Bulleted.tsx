import { dynamic, type JSX } from "@solidjs/web";
import { For } from "solid-js";

import { proseItemClass, proseListClass } from "../styles";
import type { Class } from "../types";

type ProseListProps = {
  /**
   * Its items, as an array between braces: `{["One", <>Two</>]}`. Each is phrasing content, as in
   * Text.
   */
  children: JSX.Element[];
  /** For position only. */
  class?: Class;
};

// points in prose, set as Text is; not for rows of things, which are a List. its items are its
// children, as an array: <Bulleted>{["One", <>Two</>]}</Bulleted>
const proseList = (numbered: boolean) => (props: ProseListProps) => {
  const List = dynamic(() => (numbered ? "ol" : "ul"));
  return (
    <List role="list" class={[proseListClass, props.class]}>
      <For each={props.children}>
        {(item) => (
          <li
            class={[
              proseItemClass,
              numbered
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
};

// in no particular order
const Bulleted = proseList(false),
  // as steps to be done in order
  Numbered = proseList(true);

export default Bulleted;
export { Numbered };
