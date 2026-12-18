import { CommandIcon } from "@solar-icons/solid-v2/bold/command";
import IconBase from "@solar-icons/solid-v2/lib/IconBase";
import { AltArrowUpIcon } from "@solar-icons/solid-v2/linear/alt-arrow-up";
import type { JSX } from "@solidjs/web";
import { For, Show, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import type { Class } from "../types";

// Solar has no shift or option key, so they're drawn in its bold style
const ShiftIcon = (props: { class?: string; "aria-hidden"?: "true" }) => (
  <IconBase
    {...props}
    iconName="shift-bold"
    iconBody='<path d="M12 3.5 3.5 12H8v8h8v-8h4.5L12 3.5Z" stroke-linejoin="round" stroke="currentColor" fill="currentColor"/>'
  />
);
const OptionIcon = (props: { class?: string; "aria-hidden"?: "true" }) => (
  <IconBase
    {...props}
    iconName="option-bold"
    iconBody='<path d="M3 5h5l8 14h5M15 5h6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>'
  />
);

// symbol keys as icons, named for screen readers
const icons: Record<
  string,
  { icon: () => JSX.Element; label: "command" | "shift" | "option" | "control" }
> = {
  "⌘": { icon: () => <CommandIcon aria-hidden="true" class="size-3" />, label: "command" },
  "⇧": { icon: () => <ShiftIcon aria-hidden="true" class="size-3" />, label: "shift" },
  "⌥": { icon: () => <OptionIcon aria-hidden="true" class="size-3" />, label: "option" },
  "⌃": { icon: () => <AltArrowUpIcon aria-hidden="true" class="size-3" />, label: "control" },
};

export default function Kbd(
  props: ParentProps<{
    /** The key, e.g. "K" or "⌘". */
    children?: JSX.Element;
    /** For position. */
    class?: Class;
  }>,
) {
  const words = useLocale();
  const symbol = () => (typeof props.children === "string" ? icons[props.children] : undefined);
  return (
    <kbd
      data-bone
      class={[
        "inline-flex items-center justify-center min-w-5 min-h-5 px-1 rounded",
        "bg-fl-hover font-sans text-xs text-fl-muted",
        props.class,
      ]}
    >
      <Show when={symbol()} fallback={props.children}>
        {(key) => (
          <>
            {/* text, so it has a baseline to sit on as letter keys do, rather than its bottom edge */}
            <span aria-hidden="true">{"​"}</span>
            {key().icon()}
            <span class="sr-only">{words[key().label]}</span>
          </>
        )}
      </Show>
    </kbd>
  );
}

// a shortcut's keys, side by side, e.g. [mod, "K"]: as a Button, Palette, Shortcut and Tooltip
// show them
function KbdGroup(props: {
  /** Each key, as Kbd writes it, e.g. `[mod, "K"]`. */
  keys: string[];
  /** For position. */
  class?: Class;
}) {
  return (
    <span class={["inline-flex gap-1", props.class]}>
      <For each={props.keys}>{(key) => <Kbd>{key}</Kbd>}</For>
    </span>
  );
}

export { KbdGroup };
