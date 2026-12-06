import CircleCheck from "@lucide/solid/icons/circle-check";
import CircleExclamationPoint from "@lucide/solid/icons/circle-exclamation-point";
import CircleX from "@lucide/solid/icons/circle-x";
import Info from "@lucide/solid/icons/info";
import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import { surfaceClass } from "../styles";
import type { Class, Tone } from "../types";
import Icon from "./Icon";

// each tone's icon, in its colour; shared with Toasts. none for neutral, as it'd only differ
// from info by colour
const toneIcons: Record<Exclude<Tone, "neutral">, () => JSX.Element> = {
  info: () => (
    <Icon class="text-sp-info">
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
      <CircleExclamationPoint />
    </Icon>
  ),
  danger: () => (
    <Icon tone="danger">
      <CircleX />
    </Icon>
  ),
};

// a message about a page or section, in place, for as long as it's true; drawn as a toast is
export default function Notice(props: ParentProps<{ tone?: Tone; title?: string; class?: Class }>) {
  return (
    <div
      // a danger notice shown later interrupts; any other is read when it's reached
      role={props.tone === "danger" ? "alert" : "status"}
      class={[surfaceClass({}), "flex items-start gap-2.5 px-4 py-3 text-sm", props.class]}
    >
      {props.tone !== "neutral" && toneIcons[props.tone ?? "info"]()}
      <div class="flex flex-col gap-y-1.5 min-w-0">
        <Show when={props.title}>
          <p class="font-medium" data-bone="text">
            {props.title}
          </p>
        </Show>
        <div class="text-sp-muted">{props.children}</div>
      </div>
    </div>
  );
}

export { toneIcons, type Tone };
