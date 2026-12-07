import type { JSX } from "@solidjs/web";
import { createEffect, type ParentProps } from "solid-js";

import { surfaceClass } from "../styles";
import type { Class } from "../types";

export default function Modal(
  props: ParentProps<{
    open: boolean;
    // for the command menu: wide, at the top on mobile and a quarter down on desktop
    palette?: boolean;
    // for what's too wide for a form's width, e.g. a table
    wide?: boolean;
    // what screen readers announce it as
    label: string;
    onClose: JSX.EventHandler<HTMLDialogElement, Event>;
    // on its panel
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
        "transition-[opacity,display,overlay] transition-discrete backdrop:bg-sp-scrim backdrop:transition-opacity",
        "backdrop:opacity-0 open:backdrop:opacity-100 starting:open:backdrop:opacity-0",
      ]}
    >
      <div
        class={[
          "grow relative flex flex-col max-h-[min(--spacing(192),100%)]",
          props.palette
            ? [
                "max-w-2xl self-start",
                // moved up on short windows so its list (about 30rem) still fits
                "[--mt:max(0px,min(25dvh,100dvh_-_--spacing(120))_-_--spacing(12))]",
                "md:mt-(--mt) md:max-h-[calc(100%_-_var(--mt))]",
              ]
            : props.wide
              ? "max-w-2xl"
              : "max-w-md",
        ]}
      >
        <div
          class={[surfaceClass({ overlay: true }), "@container min-h-0 overflow-auto", props.class]}
        >
          {props.children}
        </div>
      </div>
    </dialog>
  );
}
