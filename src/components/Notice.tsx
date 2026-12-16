import CircleCheck from "@lucide/solid/icons/circle-check";
import CircleX from "@lucide/solid/icons/circle-x";
import Info from "@lucide/solid/icons/info";
import TriangleExclamationPoint from "@lucide/solid/icons/triangle-exclamation-point";
import X from "@lucide/solid/icons/x";
import type { JSX } from "@solidjs/web";
import { createSignal, Show, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import { surfaceClass } from "../styles";
import type { Class, Tone } from "../types";
import Button from "./Button";
import Icon from "./Icon";

// each tone's icon, in its colour; shared with Toaster. none for neutral, as it'd only differ
// from info by colour
const toneIcons: Record<Exclude<Tone, "neutral">, () => JSX.Element> = {
  info: () => (
    <Icon tone="info">
      <Info />
    </Icon>
  ),
  success: () => (
    <Icon tone="success">
      <CircleCheck />
    </Icon>
  ),
  warning: () => (
    <Icon tone="warning">
      <TriangleExclamationPoint />
    </Icon>
  ),
  danger: () => (
    <Icon tone="danger">
      <CircleX />
    </Icon>
  ),
};

// a message about a page or section, in place, for as long as it's true; drawn as a toast is
export default function Notice(
  props: ParentProps<{
    tone?: Tone;
    title?: string;
    bleed?: boolean;
    // with a close button, as a toast has, which hides it; e.g. news that's read once
    dismissable?: boolean;
    // called as it's dismissed, e.g. to remember not to show it again
    onDismiss?: () => void;
    // announced as it appears, e.g. a failed sync, as an alert for danger; one that's there from
    // the start is read where it's reached instead
    live?: boolean;
    class?: Class;
  }>,
) {
  const words = useLocale();
  const [dismissed, setDismissed] = createSignal(false),
    // in the corner, centred on the first line, as a toast's is
    close = () => (
      <Show when={props.dismissable}>
        <span class="flex items-center h-lh -my-0.5 -mr-1.5">
          <Button
            size="small"
            label={words.dismiss}
            onClick={() => {
              setDismissed(true);
              props.onDismiss?.();
            }}
          >
            <Icon>
              <X />
            </Icon>
          </Button>
        </span>
      </Show>
    );
  const heading = () => (
    <div class="flex items-start gap-3 min-w-0">
      {props.tone !== "neutral" && toneIcons[props.tone ?? "info"]()}
      <Show when={props.title}>
        {(title) => (
          <p class="font-medium" data-bone="text">
            {title()}
          </p>
        )}
      </Show>
    </div>
  );
  return (
    <Show when={!dismissed()}>
      <div
        // a live danger notice interrupts; any other live one is read once it's quiet
        role={props.live ? (props.tone === "danger" ? "alert" : "status") : undefined}
        class={[
          surfaceClass({}),
          props.bleed
            ? "flex flex-col gap-y-3 px-4 pt-3 pb-0 text-sm"
            : "flex items-start gap-3 px-4 py-3 text-sm",
          props.class,
        ]}
      >
        {props.bleed ? (
          <>
            <Show when={props.title || props.tone !== "neutral" || props.dismissable}>
              <div class="flex items-start justify-between gap-3">
                {heading()}
                {close()}
              </div>
            </Show>
            <div data-bleed class="text-fl-muted [--fl-bleed:--spacing(4)]">
              {props.children}
            </div>
          </>
        ) : (
          <>
            {props.tone !== "neutral" && toneIcons[props.tone ?? "info"]()}
            <div class="flex flex-col gap-y-1 flex-1 min-w-0">
              <Show when={props.title}>
                <p class="font-medium" data-bone="text">
                  {props.title}
                </p>
              </Show>
              <div class="text-fl-muted">{props.children}</div>
            </div>
            {close()}
          </>
        )}
      </div>
    </Show>
  );
}

export { toneIcons, type Tone };
