// not exported from the package, so apps reach these only through components
import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { duration } from "./motion";
import { relative } from "./router";
import type { Class } from "./types";

type ButtonProps<T extends Record<string, any> = {}> = ParentProps<
  (
    | {
        /** Makes it a link, to go somewhere rather than do something. */
        href: string;
        /** With an `href`, opens it in a new tab, e.g. another app's page. */
        target?: "_blank";
      }
    | {
        /** Its role in a form. Without an `href`. */
        type?: JSX.ButtonHTMLAttributes<HTMLButtonElement>["type"];
        /** What it does. Without an `href`. */
        onClick?: JSX.EventHandler<HTMLButtonElement, MouseEvent>;
        /** Can't be pressed. Without an `href`. */
        disabled?: boolean;
      }
  ) & {
    /** For size and position. */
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

// a secondary Button's fill, which fields share. fills are mixed into what they're on, the page or a
// surface, rather than see-through, so e.g. a Canvas's dots don't show through
const neutralFill =
  "bg-[color-mix(in_srgb,var(--color-fl-fg)_8%,var(--fl-ground,var(--fl-canvas)))] not-disabled:hover:bg-[color-mix(in_srgb,var(--color-fl-fg)_12%,var(--fl-ground,var(--fl-canvas)))]";

// disabled, a filled one fades to half
const variants: Record<ButtonVariant, string> = {
  accent:
    "bg-fl-tint text-fl-on-tint not-disabled:hover:bg-fl-tint-hover disabled:bg-[color-mix(in_srgb,var(--color-fl-tint)_50%,var(--fl-ground,var(--fl-canvas)))] disabled:text-fl-on-tint/50",
  // its own text colour, as filled, not the muted of a field's suffix it can sit in
  secondary: `${neutralFill} text-fl-fg disabled:bg-[color-mix(in_srgb,var(--color-fl-fg)_4%,var(--fl-ground,var(--fl-canvas)))] disabled:text-fl-fg/50`,
  ghost: "not-disabled:hover:bg-fl-hover",
  danger:
    "bg-[color-mix(in_srgb,var(--color-fl-danger)_12%,var(--fl-ground,var(--fl-canvas)))] text-fl-danger not-disabled:hover:bg-[color-mix(in_srgb,var(--color-fl-danger)_18%,var(--fl-ground,var(--fl-canvas)))] disabled:bg-[color-mix(in_srgb,var(--color-fl-danger)_6%,var(--fl-ground,var(--fl-canvas)))] disabled:text-fl-danger/50",
};

// its own layer, which sits on a whole pixel, so an icon and text in it round together where
// text trimmed to its cap height above, e.g. a label, leaves it on a fraction of one
const snapped = "will-change-transform";

// a ghost icon is muted until hovered, so a row of them stays quiet
const buttonClass = (variant: ButtonVariant = "ghost", icon?: boolean, size?: ButtonSize) => [
  "rounded-md cursor-pointer disabled:cursor-default",
  variant === "ghost" && "disabled:opacity-50",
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
  snapped,
];

// no bolder than red, as its error says what's wrong
const dangerEdge = "border-fl-danger";

// across a field, less its border, so its text starts at --fl-inset, as a table cell's does
const fieldInset = "px-[calc(var(--fl-inset)-1px)]";

// around a button drawn as a field, which fades as it's disabled, as a Button's fill is then
const disabledBacking = "rounded-md has-[>:disabled]:bg-[var(--fl-ground,var(--fl-canvas))]";

const inputClass = (error?: string) => [
  "rounded-md text-current placeholder:text-fl-subtle",
  snapped,
  // the outline covers the border, rather than going around it
  "border focus-visible:-outline-offset-1",
  // a box around a disabled one doesn't hover
  neutralFill,
  "has-[input:disabled]:hover:bg-[color-mix(in_srgb,var(--color-fl-fg)_8%,var(--fl-ground,var(--fl-canvas)))]",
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
  "surface rounded-lg bg-fl-raised [--fl-ground:var(--fl-raised)] [--fl-radius:var(--radius-lg)]",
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
              "in-[.surface_[data-bleed]]:rounded-none in-[.surface_[data-bleed]]:border-x-0",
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

// a link in text, a Link's or a RichEditor's
const linkClass =
  "text-fl-accent underline underline-offset-2 decoration-1 decoration-fl-accent/40 hover:decoration-fl-accent hover:decoration-2";

// a row of a Menu, Select, TagInput or Palette, a pixel less round than its popup
const rowShape =
    "flex items-center gap-3 min-h-9 rounded-[calc(var(--radius-lg)-1px)] text-sm/5 text-left cursor-pointer outline-none",
  rowClass = [rowShape, "px-(--fl-option-pad)"];

// forced colours drop the fill, so the active row is outlined too
const activeRowClass =
  "bg-fl-selected forced-colors:outline-solid forced-colors:outline-2 forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]";

// a Menu's item, focused as the active row; a danger one tinted as a danger Button. in a row,
// an icon's is square, and a ticked one is filled, as a pressed Button is, so focus is outlined
const menuItemClass = (danger?: boolean, across?: boolean) => [
  rowShape,
  "disabled:opacity-50 disabled:cursor-default",
  danger && "text-fl-danger",
  across
    ? [
        "justify-center min-w-9 px-2.5 aria-checked:bg-fl-selected",
        danger ? "hover:bg-fl-danger/12" : "hover:bg-fl-hover",
        "focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 outline-fl-accent",
      ]
    : ["px-(--fl-option-pad)", danger ? "focus:bg-fl-danger/12" : "focus:bg-fl-selected"],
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

// fills at once, without a transition, so the new state shows straight away
const checkClass = (error?: string, radio?: boolean) => [
  // forced colours would drop a drawn one's fill
  "shrink-0 m-0 appearance-none forced-colors:appearance-auto cursor-pointer disabled:cursor-default",
  "border not-checked:not-disabled:hover:bg-fl-hover",
  // the accent itself, not its tint, so a checked one stands out in either theme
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

// formatted text, as a RichEditor edits it and Markdown draws it: blocks are a line apart, but for
// the first; their text isn't trimmed, as a caret's as tall
const richGap = "not-first:mt-4 [text-box:normal]",
  richList = `${richGap} pl-6 marker:text-fl-subtle [li>&]:not-first:mt-2`,
  richClass = {
    text: "text-sm/relaxed wrap-anywhere",
    block: "not-first:mt-4",
    // a table's edge, kept in a card too, e.g. an Editor, as it's set among text, not filling it
    tableEdge: "border-fl-border!",
    // a line between a table's columns
    column: "not-last:border-r",
    p: richGap,
    // as Heading's levels
    heading: [
      "not-first:mt-8 [text-box:normal] text-balance font-semibold",
      "[h1&]:font-display [h1&]:font-bold [h1&]:text-3xl",
      "[h2&]:font-display [h2&]:text-xl",
      "[h3&]:text-lg",
    ].join(" "),
    ul: `list-disc ${richList}`,
    ol: `list-decimal ${richList}`,
    li: "not-first:mt-2 [text-box:normal]",
    // a checkbox, then its text
    // one in a task is under its text, so not first in its item
    tasks: "[text-box:normal] not-in-[li]:not-first:mt-4 in-[li]:mt-2",
    task: "flex items-start gap-2 not-first:mt-2 [text-box:normal] *:last:flex-1 *:last:min-w-0",
    // as a Checkbox's box, a line tall, so it centres on its first line
    checkbox: "relative flex items-center h-lh shrink-0",
    // in a Surface, as Markdown's is; lines between its rows
    table: "w-full [&_tr:not(:last-child)>*]:border-b",
    td: "h-11 px-(--fl-inset) py-2.5 text-left align-middle border-fl-border",
    th: "bg-fl-header text-xs font-medium text-fl-muted whitespace-nowrap",
    blockquote: `${richGap} border-l-2 border-fl-control pl-4 text-fl-muted`,
    pre: `${richGap} rounded-md px-4 py-3 font-mono *:[text-box:normal]`,
    hr: "my-8 border-fl-border",
    img: "not-first:mt-4 max-w-full rounded-md",
    // a highlight, across each line it runs over
    mark: "rounded-xs bg-fl-warning-fill/35 px-0.5 text-fl-fg box-decoration-clone",
    // as a Kbd, but inline, so the caret moves through it as text
    kbd: "rounded bg-fl-hover px-1 py-0.5 font-sans text-xs text-fl-muted box-decoration-clone",
  };

// in a form on a Dialog or card, a table runs into the form's padding, to their edges; "bleed"
// marks it for the form. a form on the page has no edges to run to
const bleedClass = "bleed in-[.surface_[data-bleed]]:-mx-(--fl-bleed)";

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
  if (!row || from === undefined || from === to) return;
  slideBetween(
    row,
    row.children[from]?.getBoundingClientRect(),
    row.children[to]?.getBoundingClientRect(),
  );
};

// from where it was to where it is, e.g. where a page's number was before the numbers shifted
const slideBetween = (row: HTMLElement, a: DOMRect | undefined, b: DOMRect | undefined) => {
  const ms = duration(200);
  if (!a || !b || !ms || (a.left === b.left && a.top === b.top)) return;
  row.animate(
    {
      translate: [`${a.left - b.left}px ${a.top - b.top}px`, "0 0"],
      scale: [`${a.width / b.width} 1`, "1 1"],
    },
    { duration: ms, easing: "ease", pseudoElement: "::before" },
  );
};

// fields drawn bare in an editor's row, e.g. a TableEditor's, and boxes drawn as fields, e.g. a
// Select's or a DateInput's, so their text lines up with what's
// around them; the row draws their focus and error as its ring
const bareFields = {
  fields: [
    // doubled, to outweigh their hover and disabled fills
    "[&_[data-field][data-field]]:border-transparent [&_[data-field][data-field]]:bg-transparent",
    "[&_[data-field][data-field]]:ring-0 [&_[data-field][data-field]]:outline-none",
    "[&_:has(>[data-field]:disabled)]:bg-transparent",
  ],
  row: [
    "ring-inset ring-fl-accent has-[input:focus,textarea:focus,[data-field]:focus-visible]:ring-2",
    "has-aria-invalid:ring-1 has-aria-invalid:ring-fl-danger",
    // their notes, in line with their text
    "[&_[data-note]]:px-(--fl-inset)",
  ],
};

// before an option's label: a line tall, so it centres on its label
const optionIcon =
  "flex items-center shrink-0 h-lh text-fl-muted [&>svg]:size-4 [&>img]:size-4 [&>img]:rounded-full [&>img]:object-cover";

export {
  bareFields,
  neutralFill,
  buttonClass,
  type ButtonSize,
  type ButtonVariant,
  buttonProps,
  checkClass,
  checkLabelClass,
  indicatorClass,
  inputClass,
  fieldInset,
  interestTrigger,
  linkClass,
  richClass,
  pads,
  proseItemClass,
  proseListClass,
  slide,
  slideBetween,
  bleedClass,
  dangerEdge,
  disabledBacking,
  menuItemClass,
  rowClass,
  activeRowClass,
  listPad,
  optionIcon,
  groupHeadingClass,
  filterClass,
  emptyClass,
  emptyTextClass,
  surfaceClass,
  tableClass,
  textTones,
  type ButtonProps,
};
