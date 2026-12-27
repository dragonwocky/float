import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import { isStatus, StatusIcon, statusLine } from "../status";
import { textTones } from "../styles";
import type { Class } from "../types";

type TextProps = ParentProps<{
  /** Phrasing content: text, `<strong>`, `<code>`, `<small>` and Link. */
  children?: JSX.Element;
  /** Its colour. Unset, it's the colour around it. */
  tone?: keyof typeof textTones;
  /**
   * 12px, for metadata such as timestamps and counts; 16px, for what a page is for, under its
   * title.
   */
  size?: "small" | "large";
  /**
   * Read out as it appears, by `role="alert"`: for an error shown after something fails, e.g. with
   * `tone="danger"`. A danger, warning or info one starts with its tone's icon.
   */
  alert?: boolean;
  /** Recommended for size and position only: its size and colour are what keep text consistent. */
  class?: Class;
}>;

// an alert's icon, if its tone has one
const iconOf = (props: TextProps) => (props.alert && isStatus(props.tone) ? props.tone : undefined);

const sizes = { small: "text-xs", large: "text-base" };

// a paragraph: inline runs use <strong>, <code>, <small> and Link
export default function Text(props: TextProps) {
  return (
    <p
      role={props.alert ? "alert" : undefined}
      class={[
        "max-w-prose text-pretty wrap-break-word",
        sizes[props.size!] ?? "text-sm",
        props.tone && textTones[props.tone],
        iconOf(props) && statusLine,
        props.class,
      ]}
    >
      <Show when={iconOf(props)}>{(tone) => <StatusIcon tone={tone()} />}</Show>
      <span data-bone="text">{props.children}</span>
    </p>
  );
}

// Text within a line, where a paragraph can't go, e.g. beside a toolbar's buttons; unsized, it's
// the size around it
export function Inline(props: TextProps) {
  return (
    <span
      role={props.alert ? "alert" : undefined}
      class={[
        props.size && sizes[props.size],
        props.tone && textTones[props.tone],
        iconOf(props) && "inline-flex gap-1.5",
        props.class,
      ]}
    >
      <Show when={iconOf(props)}>{(tone) => <StatusIcon tone={tone()} />}</Show>
      <span data-bone="text">{props.children}</span>
    </span>
  );
}
