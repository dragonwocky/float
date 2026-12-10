import { createUniqueId, Show } from "solid-js";

import type { Class, Tone } from "../types";
import Tooltip, { hint } from "./Tooltip";

const tones: Record<Tone, string> = {
  neutral: "bg-fl-subtle",
  info: "bg-fl-info-fill",
  success: "bg-fl-success-fill",
  warning: "bg-fl-warning-fill",
  danger: "bg-fl-danger-fill",
};

// without a label it's decorative, so pair it with visible text; with one, it's its tooltip
export default function Dot(props: { tone: Tone; label?: string; class?: Class }) {
  const tip = createUniqueId();
  return (
    <>
      <span
        data-bone
        role={props.label ? "img" : undefined}
        aria-label={props.label}
        aria-hidden={props.label ? undefined : "true"}
        {...(props.label ? hint(tip) : {})}
        class={["inline-block shrink-0 size-2 rounded-full", tones[props.tone], props.class]}
      />
      <Show when={props.label}>
        <Tooltip id={tip} side="top">
          {props.label}
        </Tooltip>
      </Show>
    </>
  );
}

export { type Tone };
