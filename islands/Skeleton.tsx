import { For, Show } from "solid-js";

import type { Class } from "../types";
import List from "./List";

// stands in for content while it loads; sized by class
export default function Skeleton(props: { class?: Class }) {
  return (
    <div
      aria-hidden="true"
      class={["max-w-full rounded-md bg-sp-selected motion-safe:animate-pulse", props.class]}
    />
  );
}

// a List of Rows, with or without icons
function SkeletonList(props: { icon?: boolean; class?: Class }) {
  return (
    <div role="progressbar" aria-label="Loading">
      <List class={props.class}>
        <For each={["w-40", "w-56", "w-32"]}>
          {(width) => (
            <li>
              <div class="flex items-center gap-3 min-h-11 px-4">
                <Show when={props.icon}>
                  <Skeleton class="size-4" />
                </Show>
                <Skeleton class={["h-4", width]} />
                <Skeleton class="ml-auto h-4 w-16" />
              </div>
            </li>
          )}
        </For>
      </List>
    </div>
  );
}

export { SkeletonList };
