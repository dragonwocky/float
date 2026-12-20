import { CheckCircleIcon } from "@solar-icons/solid-v2/bold/check-circle";
import { CloseCircleIcon } from "@solar-icons/solid-v2/bold/close-circle";
import { DangerTriangleIcon } from "@solar-icons/solid-v2/bold/danger-triangle";
import { InfoCircleIcon } from "@solar-icons/solid-v2/bold/info-circle";
import type { JSX } from "@solidjs/web";
import { createSignal, Show, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import { relative } from "../router";
import { surfaceClass } from "../styles";
import type { Class, Tone } from "../types";
import Dismiss from "./Dismiss";
import Icon from "./Icon";

// each tone's icon, in its colour; shared with Toaster. none for neutral, as it'd only differ
// from info by colour
const toneIcons: Record<Exclude<Tone, "neutral">, () => JSX.Element> = {
  info: () => (
    <Icon tone="info">
      <InfoCircleIcon />
    </Icon>
  ),
  success: () => (
    <Icon tone="success">
      <CheckCircleIcon />
    </Icon>
  ),
  warning: () => (
    <Icon tone="warning">
      <DangerTriangleIcon />
    </Icon>
  ),
  danger: () => (
    <Icon tone="danger">
      <CloseCircleIcon />
    </Icon>
  ),
};

// a message about a page or section, in place, for as long as it's true; drawn as a toast is
export default function Notice(
  props: ParentProps<{
    /** More detail, and what to do about it. */
    children?: JSX.Element;
    /**
     * How much it matters.
     * @default "info"
     */
    tone?: Tone;
    /** The message in a few words. */
    title?: string;
    /** Makes it a link, e.g. to what it's about, named by its `title`. */
    href?: string;
    /**
     * With a close button, as a toast has, which hides it, e.g. for news that's read once.
     * @default false
     */
    dismissable?: boolean;
    /**
     * Called as it's dismissed, e.g. to remember not to show it again. Gives it a close button, as
     * `dismissable` does.
     */
    onDismiss?: () => void;
    /**
     * Announced as it appears, e.g. a sync that just failed: a `danger` one interrupts, others
     * wait. Without it, it's read where it's reached, as any text is, for one that's there from the
     * start.
     * @default false
     */
    live?: boolean;
    /** For size and position. */
    class?: Class;
  }>,
) {
  const words = useLocale(),
    [dismissed, setDismissed] = createSignal(false),
    icon = () => props.tone !== "neutral";
  return (
    <Show when={!dismissed()}>
      <div
        // a live danger notice interrupts; any other live one is read once it's quiet
        role={props.live ? (props.tone === "danger" ? "alert" : "status") : undefined}
        class={[
          surfaceClass({}),
          // its icon, title and close button in a row, its body under the title; a Table or Code
          // in it runs under the icon too, to its edges and its foot
          "group/notice grid items-start gap-x-3 gap-y-1 px-4 py-3 text-sm",
          props.href && "relative",
          "has-[.bleed]:gap-y-3 has-[.bleed]:pb-0",
          icon() ? "grid-cols-[auto_1fr_auto]" : "grid-cols-[1fr_auto]",
          props.class,
        ]}
      >
        <Show when={icon()}>{toneIcons[(props.tone ?? "info") as Exclude<Tone, "neutral">]()}</Show>
        <Show when={props.title}>
          <p class="font-medium" data-bone="text">
            {/* its link covers the notice */}
            <Show when={props.href} fallback={props.title}>
              {(href) => (
                <a
                  href={relative(href())}
                  class="after:absolute after:inset-0 after:rounded-(--fl-inner) focus-visible:outline-none focus-visible:after:outline-2 after:outline-fl-accent"
                >
                  {props.title}
                </a>
              )}
            </Show>
          </p>
        </Show>
        <div
          data-bleed
          class={[
            "min-w-0 text-fl-muted [--fl-bleed:--spacing(4)]",
            icon() ? "col-start-2" : "col-start-1",
            "group-has-[.bleed]/notice:col-span-full group-has-[.bleed]/notice:col-start-1",
          ]}
        >
          {props.children}
        </div>
        {/* in the corner, its X in line with the padding's edge */}
        <Show when={props.dismissable || props.onDismiss}>
          <Dismiss
            label={words.dismiss}
            onClick={() => {
              setDismissed(true);
              props.onDismiss?.();
            }}
            class={["z-1 -mr-1.5 row-start-1", icon() ? "col-start-3" : "col-start-2"]}
          />
        </Show>
      </div>
    </Show>
  );
}

export { toneIcons, type Tone };
