import { children, For, Show, type ParentProps } from "solid-js";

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
        class="relative flex items-center justify-center size-5 rounded-full overflow-hidden bg-fl-selected text-xs text-fl-fg font-medium"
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
              class="absolute inset-0 size-full object-cover bg-fl-surface"
            />
          )}
        </Show>
      </span>
    </span>
  );
}

// Avatars overlapping in a row, e.g. a project's members, and how many more than max there are.
// each is cut away where the next overlaps it, so it reads on any background
function AvatarGroup(
  props: ParentProps<{
    // who they are, read out in place of each, e.g. "Ada, Grace and 3 others"
    label: string;
    // how many are shown, the rest counted after them
    max?: number;
    class?: Class;
  }>,
) {
  const all = children(() => props.children).toArray,
    shown = () => all().slice(0, props.max ?? Infinity),
    more = () => all().length - shown().length;
  return (
    <span
      role="img"
      aria-label={props.label}
      class={[
        "inline-flex items-center h-lh align-top",
        // 6px over the one before, which is cut 2px around the next's circle
        "*:not-first:-ml-1.5",
        "[&>:not(:last-child)>span]:[mask-image:radial-gradient(circle_12px_at_calc(100%+4px)_50%,transparent_99%,#000_100%)]",
        props.class,
      ]}
    >
      <For each={shown()}>{(avatar) => avatar}</For>
      <Show when={more() > 0}>
        <span class="inline-flex items-center h-lh">
          <span
            data-bone
            class="flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-fl-selected text-[0.625rem] font-medium text-fl-muted tabular-nums"
          >
            +{more()}
          </span>
        </span>
      </Show>
    </span>
  );
}

export { AvatarGroup };
