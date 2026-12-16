// not exported from the package, so apps reach these only through components
import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { duration } from "./motion";
import { relative } from "./router";
import type { Class } from "./types";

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
// small, 28px, fits in a field or a row; the default is a field's 40px
type ButtonSize = "small";

// a secondary Button's fill, which fields share
const neutralFill = "bg-fl-fg/8 not-disabled:hover:bg-fl-fg/12";

const variants: Record<ButtonVariant, string> = {
  accent: "bg-fl-tint text-fl-on-tint not-disabled:hover:bg-fl-tint-hover",
  // its own text colour, as filled, not the muted of a field's suffix it can sit in
  secondary: `${neutralFill} text-fl-fg`,
  ghost: "not-disabled:hover:bg-fl-hover",
  danger: "bg-fl-danger/12 text-fl-danger not-disabled:hover:bg-fl-danger/18",
};

// a ghost icon is muted until hovered, so a row of them stays quiet
const buttonClass = (variant: ButtonVariant = "ghost", icon?: boolean, size?: ButtonSize) => [
  "rounded-md cursor-pointer disabled:cursor-default disabled:opacity-50",
  "inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-medium text-sm/4",
  // at least its size, however its text is wrapped and trimmed
  size === "small" ? (icon ? "p-1.5" : "min-h-7 px-3 py-1.5") : icon ? "p-3" : "min-h-10 px-4 py-3",
  variants[variant],
  icon && variant === "ghost" && "text-fl-muted not-disabled:hover:text-fl-fg",
  // a filled one fills more when on, as clearing its fill would read as off
  variant === "secondary"
    ? "aria-pressed:bg-fl-fg/16 not-disabled:aria-pressed:hover:bg-fl-fg/20 aria-[current]:bg-fl-fg/16"
    : "aria-pressed:bg-fl-selected aria-pressed:text-fl-fg aria-[current]:bg-fl-selected aria-[current]:text-fl-fg",
  // pressed in while held; scale, not a nudge, so it doesn't shift what's beside it
  "transition-transform duration-75 not-disabled:active:scale-[0.97] motion-reduce:transition-none",
];

// no bolder than red, as its error says what's wrong
const dangerEdge = "border-fl-danger";

const inputClass = (error?: string) => [
  "rounded-md text-current placeholder:text-fl-subtle",
  // the outline covers the border, rather than going around it
  "border focus-visible:-outline-offset-1",
  // a box around a disabled one doesn't hover
  neutralFill,
  "has-[input:disabled]:hover:bg-fl-fg/8",
  // the page has edges enough: one only for more contrast, or an error
  error ? [dangerEdge, "outline-fl-danger"] : "border-transparent contrast-more:border-fl-control",
  // has-, for a box drawn around one; of an input, as a select's disabled options are in it
  "disabled:opacity-50 disabled:cursor-default has-[input:disabled]:opacity-50 has-[input:disabled]:cursor-default",
  // a colour input's swatch fills it, inside its corners
  "[&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-0 [&::-moz-color-swatch]:border-0",
  "[&::-webkit-color-swatch]:rounded-[calc(var(--radius-md)-1px)] [&::-moz-color-swatch]:rounded-[calc(var(--radius-md)-1px)]",
];

const pads = {
  none: "[--fl-pad:0px]",
  tight: "p-1 [--fl-pad:--spacing(1)]",
  normal: "p-4 [--fl-pad:--spacing(4)]",
  loose: "p-6 [--fl-pad:--spacing(6)]",
};

// what's drawn in it rounds with rounded-(--fl-inner), so corners are concentric
const surfaceClass = (props: {
  overlay?: boolean;
  table?: boolean;
  inverse?: boolean;
  pad?: keyof typeof pads;
}) => [
  "surface rounded-lg bg-fl-raised [--fl-radius:var(--radius-lg)]",
  // its own text colour, as what's inherited is the page's
  props.inverse && "inverse text-fl-fg",
  "[--fl-inner:max(0px,calc(var(--fl-radius)-var(--fl-pad)-var(--fl-edge)))]",
  pads[props.pad ?? "none"],
  // edged on the page; ringed and shadowed above it, never both
  props.overlay
    ? "ring ring-fl-border shadow-xs dark:shadow-md [--fl-edge:0px]"
    : [
        "border border-fl-border [--fl-edge:1px]",
        // a card in a card is just its contents; a table keeps its lines in a form, so a form
        // looks the same in a Dialog, and runs edge to edge there
        props.table
          ? [
              "in-[.surface]:not-in-[:is(dialog,form)]:border-transparent in-[.surface]:not-in-[:is(dialog,form)]:bg-transparent",
              "in-[[data-bleed]]:rounded-none in-[[data-bleed]]:border-x-0",
            ]
          : // an inverse one stands out from the card it's in
            !props.inverse && "in-[.surface]:border-transparent in-[.surface]:bg-transparent",
      ],
];

// once one tooltip's open, the next opens at once; variables, as the polyfill reads them, and
// :is(), so browsers without :interest-source keep the rule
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

// quick, so suggestions opened by typing keep up
const popupMotion = [
  "open:animate-menu-in duration-100 data-[side=top]:[--fl-slide:0.5rem]",
  "opacity-0 scale-95 open:opacity-100 open:scale-100",
  "transition-[opacity,scale,display,overlay] transition-discrete ease-[ease]",
  "motion-reduce:animate-none motion-reduce:transition-none",
];

// without it, e.g. in Firefox, Select draws its own, as the browser's can't be filtered
const styledSelect = typeof CSS !== "undefined" && CSS.supports("appearance", "base-select");

// a row of a Menu, Select, Combobox or Palette, a pixel less round than its popup
const rowClass =
  "flex items-center gap-3 min-h-9 px-(--fl-option-pad) rounded-[calc(var(--radius-lg)-1px)] text-sm/5 text-left cursor-pointer outline-none";

// forced colours drop the fill, so the active row is outlined too
const activeRowClass =
  "bg-fl-selected forced-colors:outline-solid forced-colors:outline-2 forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]";

// a Menu's item, focused as the active row; a danger one tinted as a danger Button
const menuItemClass = (danger?: boolean) => [
  rowClass,
  "disabled:opacity-50 disabled:cursor-default",
  danger ? "text-fl-danger focus:bg-fl-danger/12" : "focus:bg-fl-selected",
  "forced-colors:focus:outline-solid forced-colors:focus:outline-2 forced-colors:focus:-outline-offset-2 forced-colors:focus:outline-[Highlight]",
];

// what's around a popup's rows, so a filter above lines up with their text
const listPad = "p-(--fl-list-pad) [--fl-pad:var(--fl-list-pad)]";

const groupHeadingClass = "px-(--fl-option-pad) pt-3 pb-1.5 text-xs font-medium text-fl-muted";

// a filter above a popup's rows, its text in line with theirs
const filterClass =
  // in line with the options' text, past the list's padding and theirs
  "shrink-0 w-full px-[calc(var(--fl-list-pad)+var(--fl-option-pad))] py-3 bg-transparent border-b border-fl-border text-sm font-normal text-fl-fg outline-none placeholder:text-fl-subtle";

// in place of rows, when there are none
// room around what's shown in place of rows; what's in it is laid out by whoever gives it
const emptyClass = "px-(--fl-inset) py-6",
  // what Float says itself when there's nothing, e.g. "Nothing to show"
  emptyTextClass = "text-sm font-normal text-fl-muted";

// drawn and animated as a Menu is
const pickerClass = [
  "[&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1",
  // from 95%, faded and from above; out to 95%, faded
  "open:[&::picker(select)]:animate-menu-in [&::picker(select)]:opacity-0 [&::picker(select)]:scale-95",
  "open:[&::picker(select)]:opacity-100 open:[&::picker(select)]:scale-100",
  "[&::picker(select)]:transition-[opacity,scale,display,overlay] [&::picker(select)]:transition-discrete",
  "[&::picker(select)]:duration-100 [&::picker(select)]:ease-[ease]",
  "motion-reduce:[&::picker(select)]:animate-none motion-reduce:[&::picker(select)]:transition-none",
  // an overlay, ringed as a Menu is; a column, so its filter and select all stay put
  "open:[&::picker(select)]:flex [&::picker(select)]:flex-col [&::picker(select)]:overflow-hidden",
  "[&::picker(select)]:p-0 [&::picker(select)]:rounded-lg [&::picker(select)]:border-0",
  "[&::picker(select)]:ring [&::picker(select)]:ring-fl-border [&::picker(select)]:bg-fl-raised",
  "[&::picker(select)]:shadow-xs dark:[&::picker(select)]:shadow-md",
];

// fills at once, without a transition, so the new state shows straight away
const checkClass = (error?: string, radio?: boolean) => [
  // forced colours would drop a drawn one's fill
  "shrink-0 m-0 appearance-none forced-colors:appearance-auto cursor-pointer disabled:cursor-default",
  "border not-checked:not-disabled:hover:bg-fl-hover",
  // the accent itself, not its tint, so a checked one stands out in either scheme
  "checked:bg-fl-accent checked:not-disabled:hover:bg-fl-accent/85",
  radio && "checked:bg-[radial-gradient(circle,var(--color-fl-on-accent)_6px,transparent_6.5px)]",
  error
    ? dangerEdge
    : "border-fl-control not-checked:not-disabled:hover:border-fl-subtle checked:border-transparent",
];

// the label beside one, which toggles it too
const checkLabelClass =
  "items-start gap-3 text-sm cursor-pointer has-disabled:cursor-default has-disabled:opacity-50";

// less after a paragraph, whose line isn't trimmed to its letters
const proseListClass =
  "max-w-prose list-none space-y-4 text-sm/relaxed text-pretty [:is(h2,h3)+&]:mt-4 [p+&]:mt-2.75";

// markers in the line, so they start at the text's left edge, with the lines after hung
const proseItemClass = "before:inline-block before:indent-0 before:text-fl-subtle *:indent-0";

// in a modal's form, a table runs into the form's padding; "bleed" marks it for the form
const bleedClass = "bleed in-[[data-bleed]]:-mx-(--fl-bleed)";

// shared by tables and table-like lists, so they read as one
const tableClass = {
  header: "bg-fl-header border-b border-fl-border",
  heading: "text-xs font-medium text-fl-muted whitespace-nowrap",
  rows: "divide-y divide-fl-border",
  row: "min-h-11",
  inset: "px-(--fl-inset)",
  hover: "hover:bg-fl-hover",
};

// anchored to --fl-indicator, so slide can move one background between items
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
  rowClass,
  activeRowClass,
  listPad,
  groupHeadingClass,
  filterClass,
  emptyClass,
  emptyTextClass,
  pickerClass,
  styledSelect,
  surfaceClass,
  tableClass,
  textTones,
  type ButtonProps,
};
