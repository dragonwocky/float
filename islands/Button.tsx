import { dynamic, type JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import type { Class } from "../types";

type ButtonProps<T extends Record<string, any> = {}> = ParentProps<
  (
    | { href: string }
    | {
        type?: JSX.ButtonHTMLAttributes<HTMLButtonElement>["type"];
        onClick?: JSX.EventHandler<HTMLButtonElement, MouseEvent>;
      }
  ) & {
    class?: Class;
  } & T
>;

const buttonProps = (props: ButtonProps) => ({
  href: "href" in props ? props.href : undefined,
  type: "type" in props ? props.type : undefined,
  onClick: "onClick" in props ? props.onClick : undefined,
});

export default function Button(props: ButtonProps<{ accent?: boolean }>) {
  const Button = dynamic(() => ("href" in props ? "a" : "button"));
  return (
    <Button
      {...buttonProps(props)}
      data-bone
      class={[
        "rounded-md transition px-3 py-1.5 cursor-pointer",
        "inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-medium text-sm/5 text-current",
        props.accent
          ? "ring ring-sp-accent/60 bg-sp-accent/20 hover:bg-sp-accent/30"
          : "hover:bg-sp-hover",
        props.class,
      ]}
    >
      {props.children}
    </Button>
  );
}

export { type ButtonProps, buttonProps };
