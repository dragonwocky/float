import type { JSX } from "@solidjs/web";
import { createEffect, type ParentProps } from "solid-js";

import type { Class } from "../types";
import { surfaceClass } from "./Surface";

export default function Modal(
  props: ParentProps<{
    open: boolean;
    // for the command menu: wide, at the top on mobile and a quarter down on desktop
    palette?: boolean;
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
        "size-full max-w-none max-h-none bg-transparent text-inherit",
        "overscroll-contain backdrop:overflow-hidden backdrop:overscroll-contain",
        "open:flex items-center justify-center opacity-0 open:opacity-100 open:animate-pop",
        "transition-discrete transition-all backdrop:bg-black/60 backdrop:transition-opacity",
        "backdrop:opacity-0 open:backdrop:opacity-100 starting:open:backdrop:opacity-0",
      ]}
    >
      <div
        class={[
          "grow relative max-h-192 m-6 sm:m-12",
          props.palette
            ? // moved up on short windows so its list (about 30rem) still fits
              "max-w-2xl self-start md:mt-[max(--spacing(12),min(25dvh,100dvh_-_--spacing(120)))]"
            : "max-w-md",
        ]}
      >
        <div
          class={[surfaceClass({ overlay: true }), "@container h-full overflow-auto", props.class]}
        >
          {props.children}
        </div>
      </div>
    </dialog>
  );
}
