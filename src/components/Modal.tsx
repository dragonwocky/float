import type { JSX } from "@solidjs/web";
import { createEffect, onSettled, type ParentProps } from "solid-js";

import { isShortcut } from "../shortcuts";
import { pads, surfaceClass } from "../styles";
import type { Class } from "../types";
import InFrame from "./InFrame";

// keys as Kbd shows them, e.g. [mod, "K"]; any of ⌘, Ctrl and ⌃ is mod, as isShortcut has it
const pressed = (event: KeyboardEvent, keys: string[]) =>
  isShortcut(event, keys.at(-1)!, {
    mod: keys.some((key) => ["⌘", "Ctrl", "⌃"].includes(key)),
    shift: keys.includes("⇧"),
    alt: keys.includes("⌥"),
  });

export default function Modal(
  props: ParentProps<{
    /** What it shows. */
    children?: JSX.Element;
    /** Whether it's shown. */
    open: boolean;
    /** What it's announced as, e.g. "Keyboard shortcuts". */
    label: string;
    /** The id of what in it names it, e.g. its heading, read in place of `label`. */
    labelledBy?: string;
    /** The id of what in it describes it, e.g. a paragraph under its heading. */
    describedBy?: string;
    /**
     * For one that asks for a choice before going on, e.g. a confirmation that can't be dismissed.
     */
    role?: "alertdialog";
    /**
     * Called on Escape, a click outside, or a form in it closing it. Set `open` to false here, or
     * give `setOpen`.
     */
    onClose?: JSX.EventHandler<HTMLDialogElement, Event>;
    /**
     * Called with false as it's closed, in place of `onClose`, and as its `shortcut` opens or
     * closes it.
     */
    setOpen?: (open: boolean) => void;
    /**
     * Opens or closes it from anywhere in the app, with `setOpen`, as Kbd shows the keys, e.g.
     * `[mod, "K"]` for the app's search, a Palette, which it focuses as it opens and closes once
     * one's run. Show it on what opens it too, e.g. a Search item in the Sidebar.
     */
    shortcut?: string[];
    /**
     * False, it's closed only by what's in it, e.g. a form's actions: not by a click outside, or
     * Escape.
     * @default true
     */
    dismissable?: boolean;
    /**
     * Its panel's padding, as a Surface's; none, for what pads itself.
     * @default "none"
     */
    pad?: keyof typeof pads;
    /** On its panel, e.g. a width. */
    class?: Class;
  }>,
) {
  let $modal: HTMLDialogElement | undefined,
    // a press inside, e.g. selecting text, released outside isn't a click outside
    pressedOutside = false;
  // however it's closed, once, as the dialog says so itself
  const onClose = (event: Event & { currentTarget: HTMLDialogElement; target: Element }) => {
    props.onClose?.(event);
    props.setOpen?.(false);
  };
  onSettled(() => {
    const onGlobalKeydown = (event: KeyboardEvent) => {
      if (!props.shortcut || !props.setOpen || !pressed(event, props.shortcut)) return;
      event.preventDefault();
      props.setOpen(!props.open);
    };
    addEventListener("keydown", onGlobalKeydown);
    return () => removeEventListener("keydown", onGlobalKeydown);
  });
  createEffect(
    () => props.open,
    (open) => {
      if (open && !$modal?.open) $modal?.showModal();
      if (!open && $modal?.open) $modal?.close();
    },
  );

  return (
    <dialog
      ref={(el) => ($modal = el)}
      role={props.role}
      aria-label={props.labelledBy ? undefined : props.label}
      aria-labelledby={props.labelledBy}
      aria-describedby={props.describedBy}
      // closedby, where supported, also stops Escape's second press, which cancel can't
      closedby={props.dismissable === false ? "none" : undefined}
      onClose={onClose}
      onCancel={(event) => props.dismissable === false && event.preventDefault()}
      onPointerDown={(event) => (pressedOutside = event.target === event.currentTarget)}
      onClick={(event) =>
        props.dismissable !== false
        && pressedOutside
        && event.target === event.currentTarget
        && event.currentTarget.close()
      }
      class={[
        // never scrolls, even to bring a focused option into view: what's in it shrinks to fit
        "size-full max-w-none max-h-none p-6 sm:p-12 overflow-clip bg-transparent text-inherit",
        "overscroll-contain backdrop:overflow-hidden backdrop:overscroll-contain",
        "open:flex items-center justify-center opacity-0 open:opacity-100 motion-safe:open:animate-pop",
        "transition-[opacity,display,overlay] transition-discrete backdrop:bg-fl-scrim backdrop:transition-opacity",
        // the page behind is blurred, so what's on it doesn't compete
        "backdrop:backdrop-blur-sm",
        "backdrop:opacity-0 open:backdrop:opacity-100 starting:open:backdrop:opacity-0",
      ]}
    >
      <div
        class={[
          surfaceClass({ overlay: true, pad: props.pad }),
          // shrinks to the window, leaving max-width to its class; a column, so a ScrollArea in it
          // shrinks to fit and scrolls
          "relative min-w-0 max-h-full flex flex-col",
          props.class,
        ]}
      >
        {/* what's in it isn't in a View it's opened from */}
        <InFrame value={false}>{props.children}</InFrame>
      </div>
    </dialog>
  );
}
