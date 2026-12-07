import ArrowBigUp from "@lucide/solid/icons/arrow-big-up";
import ChevronUp from "@lucide/solid/icons/chevron-up";
import Command from "@lucide/solid/icons/command";
import Option from "@lucide/solid/icons/option";
import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import type { Class } from "../types";

// symbol keys as icons, named for screen readers
const icons: Record<string, { icon: () => JSX.Element; label: string }> = {
  "⌘": { icon: () => <Command aria-hidden="true" class="size-3" />, label: "Command" },
  "⇧": { icon: () => <ArrowBigUp aria-hidden="true" class="size-3" />, label: "Shift" },
  "⌥": { icon: () => <Option aria-hidden="true" class="size-3" />, label: "Option" },
  "⌃": { icon: () => <ChevronUp aria-hidden="true" class="size-3" />, label: "Control" },
};

export default function Kbd(props: ParentProps<{ class?: Class }>) {
  const symbol = () => (typeof props.children === "string" ? icons[props.children] : undefined);
  return (
    <kbd
      data-bone
      class={[
        "inline-flex items-center justify-center min-w-5 min-h-5 px-1 rounded",
        "bg-sp-hover font-sans text-xs text-sp-muted",
        props.class,
      ]}
    >
      <Show when={symbol()} fallback={props.children}>
        {(key) => (
          <>
            {/* text, so it has a baseline to sit on as letter keys do, rather than its bottom edge */}
            <span aria-hidden="true">{"​"}</span>
            {key().icon()}
            <span class="sr-only">{key().label}</span>
          </>
        )}
      </Show>
    </kbd>
  );
}
