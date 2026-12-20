import type { JSX } from "@solidjs/web";
import { dynamic } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import { relative } from "../router";
import type { Class } from "../types";
import Dot, { type Tone } from "./Dot";

// a short label for an item's state or kind; with an href, a link, e.g. to what it labels
export default function Badge(
  props: ParentProps<{
    /** A word or two. */
    children?: JSX.Element;
    /** Adds a dot in that colour. */
    tone?: Tone;
    /** Makes it a link, e.g. to a list of everything with that label. */
    href?: string;
    /** For position. */
    class?: Class;
  }>,
) {
  const Badge = dynamic(() => (props.href ? "a" : "span"));
  return (
    <Badge
      data-bone
      href={props.href && relative(props.href)}
      class={[
        "inline-flex items-center gap-1.5 min-h-5 px-2 rounded-full border border-fl-border",
        "text-xs font-medium text-fl-muted whitespace-nowrap",
        // a larger area to tap
        props.href && "relative after:absolute after:-inset-1 hover:bg-fl-hover hover:text-fl-fg",
        props.class,
      ]}
    >
      <Show when={props.tone}>{(tone) => <Dot tone={tone()} />}</Show>
      {props.children}
    </Badge>
  );
}
