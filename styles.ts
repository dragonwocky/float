// classes and props shared between components; not in the package's exports, so apps
// reach them only through the components
import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import type { Class } from "./types";

// a link with an href, or a button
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
  "inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-medium text-sm/4",
  accent
    ? "ring ring-sp-accent/60 bg-sp-tint text-sp-on-tint not-disabled:hover:bg-sp-tint-hover"
    : "text-current not-disabled:hover:bg-sp-hover",
];

const inputClass = (error?: string) => [
  "rounded-md text-current placeholder:text-sp-subtle",
  // the outline covers the border, rather than going around it
  "border focus-visible:-outline-offset-1",
  "bg-sp-raised dark:bg-transparent border-sp-border",
  error && "ring-1 ring-sp-danger outline-sp-danger",
  // disabled, it fades to half, as every disabled control does; has-, for a field drawn around one
  "disabled:opacity-50 disabled:cursor-default has-disabled:opacity-50 has-disabled:cursor-default",
  // a colour input's swatch fills it, to its rounded corners inside the border
  "[&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-0 [&::-moz-color-swatch]:border-0",
  "[&::-webkit-color-swatch]:rounded-[calc(var(--radius-md)-1px)] [&::-moz-color-swatch]:rounded-[calc(var(--radius-md)-1px)]",
];

const pads = {
  none: "[--sp-pad:0px]",
  tight: "p-1 [--sp-pad:--spacing(1)]",
  normal: "p-4 [--sp-pad:--spacing(4)]",
  loose: "p-6 [--sp-pad:--spacing(6)]",
};

// a card on the page, or an overlay above it. its Inners, and components drawn in it, round
// their corners with rounded-(--sp-inner), so they're concentric with it
const surfaceClass = (props: { overlay?: boolean; pad?: keyof typeof pads }) => [
  "surface rounded-lg bg-sp-raised [--sp-radius:var(--radius-lg)]",
  "[--sp-inner:max(0px,calc(var(--sp-radius)-var(--sp-pad)-var(--sp-edge)))]",
  pads[props.pad ?? "none"],
  // a border on the page, or a ring with a shadow above it, never both
  props.overlay
    ? "ring ring-sp-border shadow-xs dark:shadow-md [--sp-edge:0px]"
    : [
        "border border-sp-border [--sp-edge:1px]",
        // a card in a card is just its contents
        "in-[.surface]:border-transparent in-[.surface]:bg-transparent",
      ],
];

// for a tooltip's trigger: once one tooltip is open, moving to the next is instant; as
// variables, which the polyfill reads, and :is(), so browsers without :interest-source keep the rule
const interestTrigger = [
  "[--interest-delay-start:0.4s] [--interest-delay-end:0.1s]",
  "[interest-delay:var(--interest-delay-start)_var(--interest-delay-end)]",
  "[:root:has(:is(:interest-source,.interest-source))_&]:[--interest-delay-start:0s]",
];

// text colours, shared by Text and Icon
const textTones = {
  muted: "text-sp-muted",
  subtle: "text-sp-subtle",
  accent: "text-sp-accent",
  success: "text-sp-success",
  warning: "text-sp-warning",
  danger: "text-sp-danger",
};

// a menu or dropdown's motion, as Beszel's: in from 95%, faded and 8px towards its trigger, which
// side markSide says it's on; out to 95%, faded. a closed popover is kept drawn while it fades.
// quicker than Beszel's, so one opened by typing, e.g. a Combobox's suggestions, keeps up
const popupMotion = [
  "open:animate-menu-in duration-100 data-[side=top]:[--sp-slide:0.5rem]",
  "opacity-0 scale-95 open:opacity-100 open:scale-100",
  "transition-[opacity,scale,display,overlay] transition-discrete ease-[ease]",
  "motion-reduce:animate-none motion-reduce:transition-none",
];

// what tables and table-like lists share, so they read as one: their header, set apart from the
// rows by its colour, as Beszel's, and its headings; the lines between rows, a row's least
// height, not counting its line, its text's inset from the edge, and its colour hovered; and what
// stands in for rows when there are none
const tableClass = {
  header: "bg-sp-header border-b border-sp-border",
  heading: "text-xs font-medium text-sp-muted whitespace-nowrap",
  rows: "divide-y divide-sp-border",
  row: "min-h-11",
  inset: "px-4",
  hover: "hover:bg-sp-hover",
  empty: "px-4 py-6 text-center text-sm text-sp-muted",
};

export {
  buttonClass,
  buttonProps,
  inputClass,
  interestTrigger,
  pads,
  popupMotion,
  surfaceClass,
  tableClass,
  textTones,
  type ButtonProps,
};
