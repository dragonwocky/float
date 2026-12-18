import type { JSX } from "@solidjs/web";
import { createUniqueId, Show } from "solid-js";

import type { Class, Tone } from "../types";
import Tooltip, { hint } from "./Tooltip";

const tones: Record<Tone, string> = {
  neutral: "bg-fl-subtle",
  info: "bg-fl-info",
  success: "bg-fl-success-fill",
  warning: "bg-fl-warning-fill",
  danger: "bg-fl-danger-fill",
};

// without a label it's decorative, so pair it with visible text; with one, it's its tooltip.
// with children, it marks them, on their bottom-right corner
export default function Dot(props: {
  /** Its colour. */
  tone: Tone;
  /** What it means, when there's no text beside it. Shown on hover too. */
  label?: string;
  /** For position. */
  class?: Class;
  /**
   * What it marks, e.g. an avatar: it sits on their bottom-right corner, ringed in `fl-raised`, and
   * hovering any of them shows its label.
   */
  children?: JSX.Element;
}) {
  const tip = createUniqueId();
  const dot = (
    <span
      data-bone
      role={props.label ? "img" : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : "true"}
      {...(props.label && !props.children ? hint(tip) : {})}
      class={[
        "inline-block shrink-0 size-2 rounded-full",
        tones[props.tone],
        // in the corner, so it's on the edge of a round Avatar too, ringed in a surface's colour
        // to stand clear of what it marks
        props.children && "absolute right-0 bottom-0 size-2.5 ring-2 ring-fl-raised",
        props.class,
      ]}
    />
  );
  return (
    <>
      <Show when={props.children} fallback={dot}>
        {/* the whole of what it marks opens its tooltip, as the dot's too small to aim for */}
        <span {...(props.label ? hint(tip) : {})} class="relative inline-flex w-fit">
          {props.children}
          {dot}
        </span>
      </Show>
      <Show when={props.label}>
        <Tooltip id={tip} side="top">
          {props.label}
        </Tooltip>
      </Show>
    </>
  );
}

export { type Tone };
