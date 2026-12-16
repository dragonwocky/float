import { children, For, Show, type ParentProps } from "solid-js";

import type { Class } from "../types";

// up to two initials, of their first and last names, e.g. "AL" for Ada Lovelace
const initials = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return ((words[0]?.[0] ?? "") + (words.length > 1 ? words.at(-1)![0] : "")).toUpperCase();
};

// a hue from their name, the same each time, so people without pictures are told apart
const hue = (name: string) => {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.codePointAt(0)!) | 0;
  return Math.abs(hash) % 360;
};

// someone's picture, or their initials, on a colour of their own, until it loads or if it fails; a
// line tall, so it centres on the first line beside it, as an Icon does, or large, 40px, beside a
// name and a line under it, e.g. a comment's author
export default function Avatar(props: {
  name: string;
  picture?: string;
  // read out by their name, when it isn't beside it, e.g. alone in a table's cell
  labelled?: boolean;
  size?: "large";
  class?: Class;
}) {
  return (
    <span
      role={props.labelled ? "img" : undefined}
      aria-label={props.labelled ? props.name : undefined}
      aria-hidden={props.labelled ? undefined : "true"}
      class={[
        "inline-flex items-center shrink-0 align-top",
        props.size !== "large" && "h-lh",
        props.class,
      ]}
    >
      <span
        data-bone
        style={{ "--fl-avatar-hue": hue(props.name) }}
        class={[
          "relative flex items-center justify-center rounded-full overflow-clip font-semibold",
          props.size === "large" ? "size-10 text-sm" : "size-5 text-[0.5625rem] tracking-tight",
          // pale with dark text, or deep with light text, in the scheme's own contrast
          "bg-[oklch(0.88_0.07_var(--fl-avatar-hue))] text-[oklch(0.35_0.1_var(--fl-avatar-hue))]",
          "dark:bg-[oklch(0.42_0.09_var(--fl-avatar-hue))] dark:text-[oklch(0.93_0.04_var(--fl-avatar-hue))]",
          "forced-colors:border",
        ]}
      >
        {/* under the picture, so it shows if that's missing or fails to load */}
        <span>{initials(props.name)}</span>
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
        // 3px over the one before, which is cut 1.5px around the next's circle, clear of its
        // initials
        "*:not-first:-ml-0.75",
        "[&>:not(:last-child)>span]:[mask-image:radial-gradient(circle_11.5px_at_calc(100%+7px)_50%,transparent_99%,#000_100%)]",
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
