import type { JSX } from "@solidjs/web";
import { createEffect, type ParentProps } from "solid-js";

import { surfaceClass } from "../styles";
import type { Class } from "../types";

export default function Modal(
  props: ParentProps<{
    open: boolean;
    // what screen readers announce it as
    label: string;
    onClose: JSX.EventHandler<HTMLDialogElement, Event>;
    // on its panel, which is as big as what's in it: e.g. a width, or padding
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
      aria-label={props.label}
      onClose={props.onClose}
      onPointerDown={(event) => (pressedOutside = event.target === event.currentTarget)}
      onClick={(event) =>
        pressedOutside && event.target === event.currentTarget && props.onClose(event)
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
          surfaceClass({ overlay: true }),
          // shrinks to the window, leaving max-width to its class; scrolls past its height
          "relative min-w-0 max-h-full overflow-auto",
          props.class,
        ]}
      >
        {props.children}
      </div>
    </dialog>
  );
}
