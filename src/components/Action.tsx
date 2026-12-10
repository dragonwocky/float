import type { JSX } from "@solidjs/web";
import { createUniqueId, type ParentProps } from "solid-js";

import { interestTrigger } from "../styles";
import type { Class } from "../types";
import Tooltip from "./Tooltip";

const tones = {
  neutral: "text-fl-muted hover:bg-fl-hover hover:text-fl-fg",
  info: "text-fl-muted hover:bg-fl-hover hover:text-fl-info",
  success: "text-fl-muted hover:bg-fl-hover hover:text-fl-success",
  warning: "text-fl-muted hover:bg-fl-hover hover:text-fl-warning",
  danger: "text-fl-muted hover:bg-fl-hover hover:text-fl-danger",
  confirm:
    "bg-fl-success/5 text-fl-success ring-1 ring-inset ring-fl-success/15 hover:bg-fl-success/10",
  discard:
    "bg-fl-danger/5 text-fl-danger ring-1 ring-inset ring-fl-danger/15 hover:bg-fl-danger/10",
};

// icon-only button: the tooltip shows its label, so the two always match
export default function Action(
  props: ParentProps<{
    label: string;
    // given instead of onClick, in a form
    type?: "submit";
    onClick?: JSX.EventHandler<HTMLButtonElement, MouseEvent>;
    disabled?: boolean;
    pressed?: boolean;
    tone?: keyof typeof tones;
    class?: Class;
  }>,
) {
  const tip = createUniqueId();
  return (
    <>
      <button
        type={props.type ?? "button"}
        aria-label={props.label}
        data-bone
        aria-pressed={props.pressed === undefined ? undefined : props.pressed ? "true" : "false"}
        interestfor={tip}
        onClick={props.onClick}
        disabled={props.disabled}
        class={[
          "p-1.5 rounded-md cursor-pointer disabled:cursor-default disabled:opacity-50",
          props.disabled ? "text-fl-muted" : tones[props.tone ?? "neutral"],
          // a toggle that's on, as the current of a set is
          "aria-pressed:bg-fl-selected aria-pressed:text-fl-fg",
          // a line as tall as its Icon, so it's square
          "text-sm/4",
          interestTrigger,
          props.class,
        ]}
      >
        {props.children}
      </button>
      <Tooltip id={tip}>{props.label}</Tooltip>
    </>
  );
}
