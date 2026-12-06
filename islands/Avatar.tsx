import { Show } from "solid-js";

import type { Class } from "../types";

// someone's picture, or their initial until it loads or if it fails; a line tall, so it centres
// on the first line beside it, as an Icon does
export default function Avatar(props: {
  name: string;
  picture?: string;
  // read out by their name, when it isn't beside it, e.g. alone in a table's cell
  labelled?: boolean;
  class?: Class;
}) {
  return (
    <span
      role={props.labelled ? "img" : undefined}
      aria-label={props.labelled ? props.name : undefined}
      aria-hidden={props.labelled ? undefined : "true"}
      class={["inline-flex items-center shrink-0 h-lh align-top", props.class]}
    >
      <span
        data-bone
        class="relative flex items-center justify-center size-5 rounded-full overflow-hidden bg-sp-selected text-xs text-sp-fg font-medium"
      >
        {/* under the picture, so it shows if that's missing or fails to load */}
        <span>{props.name.charAt(0).toUpperCase()}</span>
        <Show when={props.picture}>
          {(src) => (
            <img
              src={src()}
              alt=""
              referrerpolicy="no-referrer"
              onError={(event) => (event.currentTarget.hidden = true)}
              class="absolute inset-0 size-full object-cover bg-sp-surface"
            />
          )}
        </Show>
      </span>
    </span>
  );
}
