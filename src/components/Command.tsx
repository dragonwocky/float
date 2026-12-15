import { createEffect, createSignal, For, onSettled, type ParentProps } from "solid-js";

import { isShortcut, mod } from "../shortcuts";
import type { Class } from "../types";
import InCommand from "./InCommand";
import Modal from "./Modal";

// opens or closes it from elsewhere, e.g. a Search item in the Sidebar, as its shortcut does
const [open, setCommand] = createSignal(false);

// keys as Kbd shows them, e.g. [mod, "K"]; any of ⌘, Ctrl and ⌃ is mod, as isShortcut has it
const pressed = (event: KeyboardEvent, keys: string[]) =>
  isShortcut(event, keys.at(-1)!, {
    mod: keys.some((key) => ["⌘", "Ctrl", "⌃"].includes(key)),
    shift: keys.includes("⇧"),
    alt: keys.includes("⌥"),
  });

// a Modal around a Palette, its child, opened by a shortcut from anywhere
export default function Command(
  props: ParentProps<{
    // opens or closes it; mod K unless given
    shortcut?: string[];
    // what screen readers announce it as
    label?: string;
    // e.g. to load what's searched, so new records show up
    onOpen?: () => void;
    // on its panel
    class?: Class;
  }>,
) {
  const close = () => setCommand(false);
  createEffect(open, (open) => {
    if (open) props.onOpen?.();
  });

  onSettled(() => {
    const onGlobalKeydown = (event: KeyboardEvent) => {
      if (!pressed(event, props.shortcut ?? [mod, "K"])) return;
      event.preventDefault();
      setCommand(!open());
    };
    addEventListener("keydown", onGlobalKeydown);
    return () => removeEventListener("keydown", onGlobalKeydown);
  });

  return (
    <Modal
      open={open()}
      label={props.label ?? "Command menu"}
      onClose={close}
      class={[
        // a column, so its Palette's list shrinks to fit and scrolls on its own
        "w-full max-w-2xl self-start flex flex-col",
        // at the top on mobile and a quarter down on desktop, moved up on short windows so its
        // list (about 30rem) still fits
        "[--mt:max(0px,min(25dvh,100dvh_-_--spacing(120))_-_--spacing(12))]",
        "md:mt-(--mt) md:max-h-[min(--spacing(192),100%_-_var(--mt))]",
        props.class,
      ]}
    >
      <InCommand
        value={(item) => {
          close();
          // closing gives focus back to what opened it, whose tooltip would show until the new
          // page takes focus, so it's let go of once it's closed
          if (item.href)
            requestAnimationFrame(() => (document.activeElement as HTMLElement | null)?.blur());
        }}
      >
        {/* drawn anew each time it opens or closes, so it opens with nothing typed */}
        <For each={[open()]}>{() => props.children}</For>
      </InCommand>
    </Modal>
  );
}

export { setCommand };
