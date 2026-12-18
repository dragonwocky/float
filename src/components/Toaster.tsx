import { createEffect, createSignal, For, onCleanup, Show } from "solid-js";

import { useLocale } from "../locale";
import { surfaceClass } from "../styles";
import type { Class, Tone } from "../types";
import Button from "./Button";
import Dismiss from "./Dismiss";
import { toneIcons } from "./Notice";
import Spinner from "./Spinner";

type Toast = {
  message: string;
  tone: Tone;
  description?: string;
  dismissable: boolean;
  action?: ToastAction;
  duration?: number;
  // a Spinner in place of its tone's icon, while a promise it's about is pending
  loading?: boolean;
  from: HTMLElement | null;
};
// a button beside its message, e.g. Undo, which closes it once clicked
type ToastAction = {
  /** The button's text, e.g. Undo. */
  label: string;
  /** What it does. */
  onClick: () => void;
};
type ToastOptions = {
  /** Under the message, which becomes its title. */
  description?: string;
  /**
   * With a close button; false, it's closed only by what the call returns, e.g. once an upload ends.
   * @default true
   */
  dismissable?: boolean;
  /** A button beside the message, which closes it once clicked. */
  action?: ToastAction;
  /** Milliseconds until it closes, paused while it's hovered or focused; without one, it stays, so it's read at any pace. */
  duration?: number;
};
// not yet in typescript's dom types
type Notifying = Document & { ariaNotify: (message: string, options: object) => void };

const [toasts, setToasts] = createSignal<Toast[]>([]),
  [said, setSaid] = createSignal("");

// what happened, which must also show elsewhere, as a toast goes
const show = (tone: Tone, message: string, options: ToastOptions & { loading?: boolean } = {}) => {
  const from = document.activeElement as HTMLElement | null,
    { description, dismissable = true, action, duration, loading } = options,
    said = description ? `${message}. ${description}` : message,
    one: Toast = { message, tone, description, dismissable, action, duration, loading, from };
  setToasts((all) => [...all, one]);
  if ("ariaNotify" in document)
    (document as Notifying).ariaNotify(said, {
      priority: tone === "danger" ? "high" : "normal",
    });
  else {
    // a live region only reads out a change, so the same message twice is cleared in between
    setSaid("");
    requestAnimationFrame(() => setSaid(said));
  }
  return () => setToasts((all) => all.filter((other) => other !== one));
};

// neutral, or in a tone, e.g. toast.success("Saved.")
const toast = Object.assign(
  (message: string, options?: ToastOptions) => show("neutral", message, options),
  {
    info: (message: string, options?: ToastOptions) => show("info", message, options),
    success: (message: string, options?: ToastOptions) => show("success", message, options),
    warning: (message: string, options?: ToastOptions) => show("warning", message, options),
    danger: (message: string, options?: ToastOptions) => show("danger", message, options),
    // a Spinner until it settles, then what came of it
    promise: <T,>(
      promise: Promise<T>,
      messages: {
        loading: string;
        success: string | ((value: T) => string);
        error: string | ((error: unknown) => string);
      },
      options?: ToastOptions,
    ) => {
      const close = show("neutral", messages.loading, { loading: true, dismissable: false });
      promise.then(
        (value) => {
          close();
          const { success } = messages;
          show("success", typeof success === "function" ? success(value) : success, options);
        },
        (error: unknown) => {
          close();
          const { error: failed } = messages;
          show("danger", typeof failed === "function" ? failed(error) : failed, options);
        },
      );
      return promise;
    },
  },
);

// where toasts appear: render once, in the app's shell
export default function Toaster(props: {
  /** On `<Toaster />`, its region, e.g. to move it. */
  class?: Class;
}) {
  const words = useLocale();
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
      ($next ?? (toast.from?.isConnected ? toast.from : null))?.focus();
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
        aria-label={words.notifications}
        class={[
          "inset-auto right-4 bottom-4 m-0 p-0 bg-transparent overflow-visible flex-col gap-2 open:flex w-90 max-w-[calc(100vw-2rem)]",
          props.class,
        ]}
      >
        <For each={toasts()}>
          {(toast) => {
            let $toast: HTMLDivElement | undefined,
              timer: ReturnType<typeof setTimeout> | undefined,
              left = toast.duration ?? 0,
              started = 0;
            // its time runs only while it's neither hovered nor focused, so it's not closed
            // while being read or reached for
            const run = () => {
                if (!toast.duration || timer) return;
                started = Date.now();
                timer = setTimeout(() => $toast && close(toast, $toast), left);
              },
              pause = () => {
                if (!timer) return;
                clearTimeout(timer);
                timer = undefined;
                left -= Date.now() - started;
              };
            onCleanup(() => clearTimeout(timer));
            return (
              <div
                ref={(el) => {
                  $toast = el;
                  run();
                }}
                onPointerEnter={pause}
                onPointerLeave={() => !$toast?.contains(document.activeElement) && run()}
                onFocusIn={pause}
                onFocusOut={(event: FocusEvent) =>
                  !$toast?.contains(event.relatedTarget as Node)
                  && !$toast?.matches(":hover")
                  && run()
                }
                class={[
                  surfaceClass({ overlay: true, pad: "tight" }),
                  // the close button in the corner, its padding around the message
                  "flex items-start gap-1 text-sm/5",
                  "motion-safe:starting:opacity-0 motion-safe:starting:translate-y-2 motion-safe:transition-[opacity,translate] duration-150",
                ]}
              >
                <div
                  class={[
                    "flex flex-1 items-start gap-3 min-w-0 py-2.5 pl-3",
                    // without a close button, as far from the right as the left
                    !toast.dismissable && "pr-3",
                  ]}
                >
                  <Show
                    when={toast.loading}
                    fallback={toast.tone !== "neutral" && toneIcons[toast.tone]()}
                  >
                    <Spinner label="" tone="muted" />
                  </Show>
                  {/* as a Notice's title and text */}
                  <div class="flex flex-col gap-y-0.5 min-w-0 wrap-break-word">
                    <p class={toast.description && "font-medium"}>{toast.message}</p>
                    <Show when={toast.description}>
                      <p class="text-fl-muted">{toast.description}</p>
                    </Show>
                  </div>
                </div>
                {/* centred on the message's first line, before the close button */}
                <Show when={toast.action}>
                  {(action) => (
                    <span
                      class={[
                        "flex items-center box-content h-lh py-2.5",
                        !toast.dismissable && "pr-2",
                      ]}
                    >
                      <Button
                        size="small"
                        variant="secondary"
                        onClick={() => {
                          action().onClick();
                          close(toast, $toast!);
                        }}
                      >
                        {action().label}
                      </Button>
                    </span>
                  )}
                </Show>
                {/* centred on the message's first line */}
                <Show when={toast.dismissable}>
                  <Dismiss
                    label={words.dismiss}
                    onClick={() => close(toast, $toast!)}
                    class="box-content py-2.5"
                  />
                </Show>
              </div>
            );
          }}
        </For>
      </div>
    </>
  );
}

export { toast, type ToastAction, type ToastOptions, type Tone };
