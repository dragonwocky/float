// classes and props shared between components; not in the package's exports, so apps
// reach them only through the components
import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { duration } from "./motion";
import { relative } from "./router";
import type { Class } from "./types";

// a link with an href, or a button
type ButtonProps<T extends Record<string, any> = {}> = ParentProps<
  // a target of "_blank" opens it in a new tab, e.g. another app's page
  (
    | { href: string; target?: "_blank" }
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
  href: "href" in props ? relative(props.href) : undefined,
  target: "href" in props ? props.target : undefined,
  rel: "href" in props && props.target === "_blank" ? "noopener" : undefined,
  type: "type" in props ? props.type : undefined,
  onClick: "onClick" in props ? props.onClick : undefined,
  disabled: "disabled" in props ? props.disabled : undefined,
});

type ButtonVariant = "accent" | "secondary" | "ghost" | "danger";
// small is 28px, for tight spots, e.g. in a field or a row; the default is 40px, as a field
type ButtonSize = "small";

// a secondary Button's fill, which fields share
const neutralFill = "bg-fl-fg/8 not-disabled:hover:bg-fl-fg/12";

// filled, from the accent's tint to none; danger is tinted red, as accent is tinted its colour
const variants: Record<ButtonVariant, string> = {
  accent: "bg-fl-tint text-fl-on-tint not-disabled:hover:bg-fl-tint-hover",
  // its own text colour, as filled, not the muted of a field's suffix it can sit in
  secondary: `${neutralFill} text-fl-fg`,
  ghost: "not-disabled:hover:bg-fl-hover",
  danger: "bg-fl-danger/12 text-fl-danger not-disabled:hover:bg-fl-danger/18",
};

// an icon alone is square, as tall as one with text, and a ghost one's muted until hovered
const buttonClass = (variant: ButtonVariant = "ghost", icon?: boolean, size?: ButtonSize) => [
  "rounded-md cursor-pointer disabled:cursor-default disabled:opacity-50",
  "inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-medium text-sm/4",
  size === "small" ? (icon ? "p-1.5" : "px-3 py-1.5") : icon ? "p-3" : "px-4 py-3",
  variants[variant],
  icon && variant === "ghost" && "text-fl-muted not-disabled:hover:text-fl-fg",
  // a toggle that's on, as the current of a set is; a filled one fills more, not less
  variant === "secondary"
    ? "aria-pressed:bg-fl-fg/16 not-disabled:aria-pressed:hover:bg-fl-fg/20 aria-[current]:bg-fl-fg/16"
    : "aria-pressed:bg-fl-selected aria-pressed:text-fl-fg aria-[current]:bg-fl-selected aria-[current]:text-fl-fg",
  // pressed in while held; scale, not a nudge, so it doesn't shift what's beside it
  "transition-transform duration-75 not-disabled:active:scale-[0.97] motion-reduce:transition-none",
];

// an invalid field's edge: its border in red, no bolder, as its error says what's wrong
const dangerEdge = "border-fl-danger";

const inputClass = (error?: string) => [
  "rounded-md text-current placeholder:text-fl-subtle",
  // the outline covers the border, rather than going around it
  "border focus-visible:-outline-offset-1",
  // filled as a secondary Button; a box around a disabled one doesn't hover
  neutralFill,
  "has-disabled:hover:bg-fl-fg/8",
  // filled, not edged, as the page has edges enough; an edge only for more contrast, or in red
  error ? [dangerEdge, "outline-fl-danger"] : "border-transparent contrast-more:border-fl-control",
  // disabled, it fades to half, as every disabled control does; has-, for a field drawn around one
  "disabled:opacity-50 disabled:cursor-default has-disabled:opacity-50 has-disabled:cursor-default",
  // a colour input's swatch fills it, to its rounded corners inside the border
  "[&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-0 [&::-moz-color-swatch]:border-0",
  "[&::-webkit-color-swatch]:rounded-[calc(var(--radius-md)-1px)] [&::-moz-color-swatch]:rounded-[calc(var(--radius-md)-1px)]",
];

const pads = {
  none: "[--fl-pad:0px]",
  tight: "p-1 [--fl-pad:--spacing(1)]",
  normal: "p-4 [--fl-pad:--spacing(4)]",
  loose: "p-6 [--fl-pad:--spacing(6)]",
};

// a card on the page, or an overlay above it. its Inners, and components drawn in it, round
// their corners with rounded-(--fl-inner), so they're concentric with it
const surfaceClass = (props: {
  overlay?: boolean;
  table?: boolean;
  inverse?: boolean;
  pad?: keyof typeof pads;
}) => [
  "surface rounded-lg bg-fl-raised [--fl-radius:var(--radius-lg)]",
  // in the other colour scheme, with its own text colour as what's inherited is the page's
  props.inverse && "inverse text-fl-fg",
  "[--fl-inner:max(0px,calc(var(--fl-radius)-var(--fl-pad)-var(--fl-edge)))]",
  pads[props.pad ?? "none"],
  // a border on the page, or a ring with a shadow above it, never both
  props.overlay
    ? "ring ring-fl-border shadow-xs dark:shadow-md [--fl-edge:0px]"
    : [
        "border border-fl-border [--fl-edge:1px]",
        // a card in a card is just its contents; a table in a modal or a form keeps its lines, so
        // a form's the same in a Dialog as on a card, and in a form runs edge to edge, so has
        // none at its sides
        props.table
          ? [
              "in-[.surface]:not-in-[:is(dialog,form)]:border-transparent in-[.surface]:not-in-[:is(dialog,form)]:bg-transparent",
              "in-[[data-bleed]]:rounded-none in-[[data-bleed]]:border-x-0",
            ]
          : // an inverse one stands out from the card it's in
            !props.inverse && "in-[.surface]:border-transparent in-[.surface]:bg-transparent",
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
  muted: "text-fl-muted",
  subtle: "text-fl-subtle",
  accent: "text-fl-accent",
  info: "text-fl-info",
  success: "text-fl-success",
  warning: "text-fl-warning",
  danger: "text-fl-danger",
};

// a menu or dropdown's motion: in from 95%, faded and 8px towards its trigger, on the side
// markSide says; out to 95%, faded, kept drawn while it fades. quick, so suggestions opened by
// typing keep up
const popupMotion = [
  "open:animate-menu-in duration-100 data-[side=top]:[--fl-slide:0.5rem]",
  "opacity-0 scale-95 open:opacity-100 open:scale-100",
  "transition-[opacity,scale,display,overlay] transition-discrete ease-[ease]",
  "motion-reduce:animate-none motion-reduce:transition-none",
];

// without it, e.g. in Firefox, a select is the browser's own: unfiltered, text alone, and a
// multiple one is a list a few rows tall, as one row tall it can't open
const styledSelect = typeof CSS !== "undefined" && CSS.supports("appearance", "base-select");

// an item in a Menu: as a Palette's row, and a Select's option; a danger one tinted as a danger Button once hovered
const menuItemClass = (danger?: boolean) => [
  "flex items-center gap-3 min-h-9 px-3 rounded-[calc(var(--radius-lg)-1px)] text-sm/5 text-left cursor-pointer outline-none",
  "disabled:opacity-50 disabled:cursor-default",
  danger ? "text-fl-danger focus:bg-fl-danger/12" : "focus:bg-fl-selected",
  // forced colours drop the fill, so the focused one is outlined
  "forced-colors:focus:outline-solid forced-colors:focus:outline-2 forced-colors:focus:-outline-offset-2 forced-colors:focus:outline-[Highlight]",
];

// a select's dropdown, in the top layer: drawn and animated as a Menu is
const pickerClass = [
  "[&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1",
  // from 95%, faded and from above; out to 95%, faded
  "open:[&::picker(select)]:animate-menu-in [&::picker(select)]:opacity-0 [&::picker(select)]:scale-95",
  "open:[&::picker(select)]:opacity-100 open:[&::picker(select)]:scale-100",
  "[&::picker(select)]:transition-[opacity,scale,display,overlay] [&::picker(select)]:transition-discrete",
  "[&::picker(select)]:duration-100 [&::picker(select)]:ease-[ease]",
  "motion-reduce:[&::picker(select)]:animate-none motion-reduce:[&::picker(select)]:transition-none",
  // an overlay: a ring and a shadow, rather than a border
  // a column: a filter and select all stay put, and the options scroll in a ScrollArea between
  "open:[&::picker(select)]:flex [&::picker(select)]:flex-col [&::picker(select)]:overflow-hidden",
  "[&::picker(select)]:p-0 [&::picker(select)]:rounded-lg [&::picker(select)]:border-0",
  "[&::picker(select)]:ring [&::picker(select)]:ring-fl-border [&::picker(select)]:bg-fl-raised",
  "[&::picker(select)]:shadow-xs dark:[&::picker(select)]:shadow-md",
];

// a checkbox's, radio's or switch's box, drawn alike; it fills at once, so the new state shows
// straight away. off, it's bare; on, filled with the accent, with no border, and a radio has a
// dot, as it has no tick
const checkClass = (error?: string, radio?: boolean) => [
  // in forced colours, the browser's own, as a drawn one's fill would be dropped
  "shrink-0 m-0 appearance-none forced-colors:appearance-auto cursor-pointer disabled:cursor-default",
  "border not-checked:not-disabled:hover:bg-fl-hover",
  // filled with the accent itself, so a checked one stands out in either scheme
  "checked:bg-fl-accent checked:not-disabled:hover:bg-fl-accent/85",
  radio && "checked:bg-[radial-gradient(circle,var(--color-fl-on-accent)_6px,transparent_6.5px)]",
  error
    ? dangerEdge
    : "border-fl-control not-checked:not-disabled:hover:border-fl-subtle checked:border-transparent",
];

// the label beside one, which toggles it too
const checkLabelClass =
  "items-start gap-3 text-sm cursor-pointer has-disabled:cursor-default has-disabled:opacity-50";

// Bullets' and Numbers': set as Text is, looser, and as far from a heading or paragraph above as
// items are apart; less after a paragraph, whose line isn't trimmed to its letters
const proseListClass =
  "max-w-prose list-none space-y-4 text-sm/relaxed text-pretty [:is(h2,h3)+&]:mt-4 [p+&]:mt-2.75";

// their items: markers drawn in the line, so they start at the left edge, as the text above does,
// with the lines after hung beside them
const proseItemClass = "before:inline-block before:indent-0 before:text-fl-subtle *:indent-0";

// on what scrolls a table sideways: in a modal's form, it takes the form's padding at its sides,
// and at its end when it's last there; "bleed" marks it for the form
const bleedClass = "bleed in-[[data-bleed]]:-mx-(--fl-bleed)";

// what tables and table-like lists share, so they read as one
const tableClass = {
  header: "bg-fl-header border-b border-fl-border",
  heading: "text-xs font-medium text-fl-muted whitespace-nowrap",
  rows: "divide-y divide-fl-border",
  row: "min-h-11",
  inset: "px-4",
  hover: "hover:bg-fl-hover",
  empty: "px-4 py-6 text-center text-sm text-fl-muted",
};

// the background behind a row's chosen item, e.g. a tab: put on the item named by --fl-indicator
// with anchor positioning, which slide moves it from the one chosen before
const indicatorClass = [
  "before:absolute before:[position-anchor:var(--fl-indicator)] before:rounded-md before:bg-fl-selected",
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
  neutralFill,
  buttonClass,
  type ButtonSize,
  type ButtonVariant,
  buttonProps,
  checkClass,
  checkLabelClass,
  indicatorClass,
  inputClass,
  interestTrigger,
  pads,
  popupMotion,
  proseItemClass,
  proseListClass,
  slide,
  bleedClass,
  dangerEdge,
  menuItemClass,
  pickerClass,
  styledSelect,
  surfaceClass,
  tableClass,
  textTones,
  type ButtonProps,
};
