import type { JSX } from "@solidjs/web";
import { createUniqueId, type ParentProps } from "solid-js";

import { interestTrigger } from "../styles";
import type { Class } from "../types";
import Tooltip from "./Tooltip";

const tones = {
  neutral: "text-sp-muted hover:bg-sp-hover hover:text-sp-fg",
  danger: "text-sp-muted hover:bg-sp-hover hover:text-sp-danger",
  confirm:
    "bg-sp-success/5 text-sp-success ring-1 ring-inset ring-sp-success/15 hover:bg-sp-success/10",
  discard:
    "bg-sp-danger/5 text-sp-danger ring-1 ring-inset ring-sp-danger/15 hover:bg-sp-danger/10",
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
          props.disabled ? "text-sp-muted" : tones[props.tone ?? "neutral"],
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
