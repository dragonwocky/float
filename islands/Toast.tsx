import X from "@lucide/solid/icons/x";
import { createEffect, createSignal, For } from "solid-js";

import { surfaceClass } from "../styles";
import type { Class, Tone } from "../types";
import Icon from "./Icon";
import IconButton from "./IconButton";
import StatusDot from "./StatusDot";

type Toast = { message: string; tone: Tone; from: Element | null };

const [toasts, setToasts] = createSignal<Toast[]>([]),
  [said, setSaid] = createSignal("");

// says what happened, until it's closed; it must also be shown elsewhere on the page
function toast(message: string, tone: Tone = "neutral") {
  setToasts((all) => [...all, { message, tone, from: document.activeElement }]);
  const priority = tone === "danger" ? "high" : "normal";
  if ("ariaNotify" in document)
    (document as Document & { ariaNotify: (m: string, o: object) => void }).ariaNotify(message, {
      priority,
    });
  else setSaid(message);
}

// where toasts appear: render once, in the app's shell
export default function Toasts(props: { class?: Class }) {
  let $region: HTMLDivElement | undefined;
  createEffect(
    () => toasts().length > 0,
    (open) => void $region?.togglePopover(open),
  );
  const close = (toast: Toast, $toast: HTMLElement) => {
    const $next = ($toast.nextElementSibling ?? $toast.previousElementSibling)?.querySelector(
      "button",
    );
    // focus moves to the next toast, or back to where it was when the toast appeared
    if ($toast.contains(document.activeElement))
      ($next ?? (toast.from?.isConnected ? (toast.from as HTMLElement) : null))?.focus();
    setToasts((all) => all.filter((one) => one !== toast));
  };
  return (
    <>
      <div aria-live="polite" class="sr-only">
        {said()}
      </div>
      <div
        ref={(el) => ($region = el)}
        popover="manual"
        role="region"
        aria-label="Notifications"
        class={[
          "inset-auto right-4 bottom-4 m-0 p-0 bg-transparent overflow-visible flex-col gap-2 open:flex w-80 max-w-[calc(100vw-2rem)]",
          props.class,
        ]}
      >
        <For each={toasts()}>
          {(toast) => {
            let $toast: HTMLDivElement | undefined;
            return (
              <div
                ref={(el) => ($toast = el)}
                class={[
                  surfaceClass({ overlay: true, pad: "tight" }),
                  // the close button in the corner, its padding around the message
                  "flex items-start gap-1 text-sm",
                  "motion-safe:starting:opacity-0 motion-safe:starting:translate-y-2 motion-safe:transition-[opacity,translate] duration-150",
                ]}
              >
                <div class="flex flex-1 items-start gap-2.5 min-w-0 py-2.5 pl-3">
                  <span class="flex items-center h-lh">
                    <StatusDot tone={toast.tone} />
                  </span>
                  <p class="min-w-0 wrap-break-word">{toast.message}</p>
                </div>
                {/* centred on the message's first line */}
                <span class="flex items-center box-content h-lh py-2.5">
                  <IconButton label="Close" onClick={() => close(toast, $toast!)}>
                    <Icon>
                      <X />
                    </Icon>
                  </IconButton>
                </span>
              </div>
            );
          }}
        </For>
      </div>
    </>
  );
}

export { toast, type Tone };
