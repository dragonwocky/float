import { dynamic } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import { relative } from "../router";
import type { Class } from "../types";
import Dot, { type Tone } from "./Dot";

// a short label for an item's state or kind; with an href, a link, e.g. to what it labels
export default function Badge(props: ParentProps<{ tone?: Tone; href?: string; class?: Class }>) {
  const Badge = dynamic(() => (props.href ? "a" : "span"));
  return (
    <Badge
      data-bone
      href={props.href && relative(props.href)}
      class={[
        "inline-flex items-center gap-1.5 min-h-5 px-2 rounded-full border border-fl-border",
        "text-xs font-medium text-fl-muted whitespace-nowrap",
        props.href && "hover:bg-fl-hover hover:text-fl-fg",
        props.class,
      ]}
    >
      <Show when={props.tone}>{(tone) => <Dot tone={tone()} />}</Show>
      {props.children}
    </Badge>
  );
}
