import type { JSX } from "@solidjs/web";
import { createEffect, type ParentProps } from "solid-js";

import { pads, surfaceClass } from "../styles";
import type { Class } from "../types";
import InViewer from "./InViewer";

export default function Modal(
  props: ParentProps<{
    open: boolean;
    // what screen readers announce it as
    label: string;
    // in place of label, the id of what names it, e.g. a Dialog's title, and of what describes it
    labelledBy?: string;
    describedBy?: string;
    // one that asks for a choice before going on, e.g. a confirmation that can't be dismissed
    role?: "alertdialog";
    onClose: JSX.EventHandler<HTMLDialogElement, Event>;
    // false, it's closed only by what's in it: not by a click outside, or Escape
    dismissable?: boolean;
    // its panel's, as a Surface's; none, for what pads itself, e.g. a Dialog
    pad?: keyof typeof pads;
    // on its panel, which is as big as what's in it: e.g. a width
    class?: Class;
  }>,
) {
  let $modal: HTMLDialogElement | undefined,
    // a press inside, e.g. selecting text, released outside isn't a click outside
    pressedOutside = false;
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
      onClose={props.onClose}
      onCancel={(event) => props.dismissable === false && event.preventDefault()}
      onPointerDown={(event) => (pressedOutside = event.target === event.currentTarget)}
      onClick={(event) =>
        props.dismissable !== false
        && pressedOutside
        && event.target === event.currentTarget
        && props.onClose(event)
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
        <InViewer value={false}>{props.children}</InViewer>
      </div>
    </dialog>
  );
}
