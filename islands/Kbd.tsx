import ArrowBigUp from "@lucide/solid/icons/arrow-big-up";
import Command from "@lucide/solid/icons/command";
import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

// symbol keys as icons, named for screen readers
const icons: Record<string, { icon: () => JSX.Element; label: string }> = {
  "⌘": { icon: () => <Command aria-hidden="true" class="size-3" />, label: "Command" },
  "⇧": { icon: () => <ArrowBigUp aria-hidden="true" class="size-3" />, label: "Shift" },
};

export default function Kbd(props: ParentProps<{}>) {
  const symbol = () => (typeof props.children === "string" ? icons[props.children] : undefined);
  return (
    <kbd
      class={[
        "inline-flex items-center justify-center min-w-5 h-5 px-1 rounded border",
        "border-sp-border bg-sp-raised font-sans text-xs text-sp-muted",
      ]}
    >
      <Show when={symbol()} fallback={props.children}>
        {(key) => (
          <>
            {key().icon()}
            <span class="sr-only">{key().label}</span>
          </>
        )}
      </Show>
    </kbd>
  );
}
