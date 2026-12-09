import type { ParentProps } from "solid-js";

import { textTones } from "../styles";
import type { Class } from "../types";

type TextProps = ParentProps<{
  // info, success and warning are for icons only
  tone?: Exclude<keyof typeof textTones, "info" | "success" | "warning">;
  // small for metadata, not content; large for what a page is for, under its title
  size?: "small" | "large";
  // read out when it appears, e.g. an error after a failed save
  alert?: boolean;
  class?: Class;
}>;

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
        props.class,
      ]}
    >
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
      data-bone="text"
      class={[props.size && sizes[props.size], props.tone && textTones[props.tone], props.class]}
    >
      {props.children}
    </span>
  );
}
