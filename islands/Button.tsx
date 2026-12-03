import { dynamic, type JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import type { Class } from "../types";

type ButtonProps<T extends Record<string, any> = {}> = ParentProps<
  (
    | { href: string }
    | {
        type?: JSX.ButtonHTMLAttributes<HTMLButtonElement>["type"];
        onClick?: JSX.EventHandler<HTMLButtonElement, MouseEvent>;
        disabled?: boolean;
      }
  ) & {
    class?: Class;
  } & T
>;

const buttonProps = (props: ButtonProps) => ({
  href: "href" in props ? props.href : undefined,
  type: "type" in props ? props.type : undefined,
  onClick: "onClick" in props ? props.onClick : undefined,
  disabled: "disabled" in props ? props.disabled : undefined,
});

const buttonClass = (accent?: boolean) => [
  "rounded-md px-3 py-1.5 cursor-pointer disabled:cursor-default disabled:opacity-50",
  "inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-medium text-sm/5 text-current",
  "[&>svg]:size-4 [&>svg]:shrink-0",
  accent
    ? "ring ring-sp-accent/60 bg-sp-accent/20 not-disabled:hover:bg-sp-accent/30"
    : "not-disabled:hover:bg-sp-hover",
];

export default function Button(props: ButtonProps<{ accent?: boolean }>) {
  const Button = dynamic(() => ("href" in props ? "a" : "button"));
  return (
    <Button {...buttonProps(props)} data-bone class={[buttonClass(props.accent), props.class]}>
      {props.children}
    </Button>
  );
}

export { type ButtonProps, buttonClass, buttonProps };
