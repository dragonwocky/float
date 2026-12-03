import CircleCheck from "@lucide/solid/icons/circle-check";
import CircleExclamationPoint from "@lucide/solid/icons/circle-exclamation-point";
import CircleX from "@lucide/solid/icons/circle-x";
import Info from "@lucide/solid/icons/info";
import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import type { Class, Tone as Status } from "../types";
import Icon from "./Icon";

// not neutral: each tone has its own icon, and a neutral one would only differ from info by colour
type Tone = Exclude<Status, "neutral">;

const tones: Record<Tone, { class: string; icon: () => JSX.Element }> = {
  info: {
    class: "border-sp-info/30 bg-sp-info/8 [&_svg]:text-sp-info",
    icon: () => <Info />,
  },
  success: {
    class: "border-sp-success/30 bg-sp-success/8 [&_svg]:text-sp-success",
    icon: () => <CircleCheck />,
  },
  warning: {
    class: "border-sp-warning/30 bg-sp-warning/8 [&_svg]:text-sp-warning",
    icon: () => <CircleExclamationPoint />,
  },
  danger: {
    class: "border-sp-danger/30 bg-sp-danger/8 [&_svg]:text-sp-danger",
    icon: () => <CircleX />,
  },
};

// a message about a page or section, in place, for as long as it's true
export default function Banner(props: ParentProps<{ tone?: Tone; title?: string; class?: Class }>) {
  const tone = () => tones[props.tone ?? "info"];
  return (
    <div
      // a danger banner shown later interrupts; any other is read when it's reached
      role={props.tone === "danger" ? "alert" : "status"}
      class={["flex gap-3 px-4 py-3 rounded-lg border text-sm", tone().class, props.class]}
    >
      <Icon>{tone().icon()}</Icon>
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

export { type Tone };
