// classes and props shared between components; not in the package's exports, so apps
// reach them only through the components
import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { duration } from "./router";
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
const surfaceClass = (props: { overlay?: boolean; table?: boolean; pad?: keyof typeof pads }) => [
  "surface rounded-lg bg-sp-raised [--sp-radius:var(--radius-lg)]",
  "[--sp-inner:max(0px,calc(var(--sp-radius)-var(--sp-pad)-var(--sp-edge)))]",
  pads[props.pad ?? "none"],
  // a border on the page, or a ring with a shadow above it, never both
  props.overlay
    ? "ring ring-sp-border shadow-xs dark:shadow-md [--sp-edge:0px]"
    : [
        "border border-sp-border [--sp-edge:1px]",
        // a card in a card is just its contents; a table in a modal keeps its lines, and in a
        // modal's form runs edge to edge, so has none at its sides
        props.table
          ? [
              "in-[.surface]:not-in-[dialog]:border-transparent in-[.surface]:not-in-[dialog]:bg-transparent",
              "in-[[data-bleed]]:rounded-none in-[[data-bleed]]:border-x-0",
            ]
          : "in-[.surface]:border-transparent in-[.surface]:bg-transparent",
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
  info: "text-sp-info",
  success: "text-sp-success",
  warning: "text-sp-warning",
  danger: "text-sp-danger",
};

// a menu or dropdown's motion: in from 95%, faded and 8px towards its trigger, on the side
// markSide says; out to 95%, faded, kept drawn while it fades. quick, so suggestions opened by
// typing keep up
const popupMotion = [
  "open:animate-menu-in duration-100 data-[side=top]:[--sp-slide:0.5rem]",
  "opacity-0 scale-95 open:opacity-100 open:scale-100",
  "transition-[opacity,scale,display,overlay] transition-discrete ease-[ease]",
  "motion-reduce:animate-none motion-reduce:transition-none",
];

// a checkbox's, radio's or switch's box, drawn alike; it fills at once, so the new state shows
// straight away
const checkClass = (error?: string) => [
  "shrink-0 m-0 appearance-none cursor-pointer disabled:cursor-default",
  "border border-sp-border bg-sp-raised dark:not-checked:bg-transparent",
  "not-checked:not-disabled:hover:border-sp-subtle checked:border-sp-accent/60 checked:bg-sp-tint",
  error && "ring-1 ring-sp-danger",
];

// the label beside one, which toggles it too
const checkLabelClass =
  "items-start gap-2 text-sm cursor-pointer has-disabled:cursor-default has-disabled:opacity-50";

// Bullets' and Numbers': set as Text is, with quieter markers
const proseListClass = "max-w-prose pl-5 space-y-2 text-sm text-pretty marker:text-sp-subtle";

// on what scrolls a table sideways: in a modal's form, it takes the form's padding at its sides,
// and at its end when it's last there; "bleed" marks it for the form
const bleedClass = "bleed in-[[data-bleed]]:-mx-(--sp-bleed)";

// what tables and table-like lists share, so they read as one
const tableClass = {
  header: "bg-sp-header border-b border-sp-border",
  heading: "text-xs font-medium text-sp-muted whitespace-nowrap",
  rows: "divide-y divide-sp-border",
  row: "min-h-11",
  inset: "px-4",
  hover: "hover:bg-sp-hover",
  empty: "px-4 py-6 text-center text-sm text-sp-muted",
};

// the background behind a row's chosen item, e.g. a tab: put on the item named by --sp-indicator
// with anchor positioning, which slide moves it from the one chosen before
const indicatorClass = [
  "before:absolute before:[position-anchor:var(--sp-indicator)] before:rounded-md before:bg-sp-selected",
  "before:[top:anchor(top)] before:[left:anchor(left)] before:origin-left",
  "before:[width:anchor-size(width)] before:[height:anchor-size(height)]",
  "not-supports-[position-anchor:--a]:before:hidden",
];

// as a transform, so it's smooth while the main thread is busy, e.g. drawing a tab's panel
const slide = (row: HTMLElement | undefined, from: number | undefined, to: number) => {
  const ms = duration(200);
  if (!row || from === undefined || from === to || !ms) return;
  const a = row.children[from]?.getBoundingClientRect(),
    b = row.children[to]?.getBoundingClientRect();
  if (!a || !b) return;
  row.animate(
    {
      translate: [`${a.left - b.left}px ${a.top - b.top}px`, "0 0"],
      scale: [`${a.width / b.width} 1`, "1 1"],
    },
    { duration: ms, easing: "ease", pseudoElement: "::before" },
  );
};

export {
  buttonClass,
  buttonProps,
  checkClass,
  checkLabelClass,
  indicatorClass,
  inputClass,
  interestTrigger,
  pads,
  popupMotion,
  proseListClass,
  slide,
  bleedClass,
  surfaceClass,
  tableClass,
  textTones,
  type ButtonProps,
};
