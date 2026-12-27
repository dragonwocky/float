import type { JSX } from "@solidjs/web";
import {
  createContext,
  createEffect,
  createUniqueId,
  useContext,
  type ComponentProps,
  type ParentProps,
} from "solid-js";

import { markSide } from "../origin";
import { surfaceClass } from "../styles";
import type { Class } from "../types";
import Button from "./Button";
import InMenu from "./InMenu";

// quick, so suggestions opened by typing keep up
const popupMotion = [
  "open:animate-menu-in duration-100 data-[side=top]:[--fl-slide:0.5rem]",
  "opacity-0 scale-95 open:opacity-100 open:scale-100",
  "transition-[opacity,scale,display,overlay] transition-discrete ease-[ease]",
  "motion-reduce:animate-none motion-reduce:transition-none",
];

// a popup beside its anchor, on the top layer: below it, or flipped where there's no room, and
// sliding in from it. a Menu's, a Select's, a date input's and a TagInput's, and a Popover's
function Panel(
  props: ParentProps<{
    id: string;
    // the anchor-name of what it opens beside, e.g. `--${id}`; else the button that opens it
    anchor?: string;
    // what it slides in from; one with aria-expanded has it kept in step
    trigger: () => HTMLElement | undefined;
    // given, it's opened and closed by this alone, not by a click outside or escape
    open?: boolean;
    // a field's: at least as wide as it, and only ever above or below it
    dropdown?: boolean;
    // at its side, its top level with the anchor's, e.g. a submenu beside its item; or above it,
    // flipped below where there's no room, a dropdown's at its start and any other's centred; or at
    // a point, e.g. the pointer, with it just inside the panel's corner
    side?: "beside" | "above" | "point";
    onToggle?: (open: boolean) => void;
    ref?: (el: HTMLElement) => void;
    role?: "dialog";
    "aria-label"?: string;
    "aria-labelledby"?: string;
    // its size and padding
    class?: Class;
  }>,
) {
  let $panel: HTMLElement | undefined;
  createEffect(
    () => props.open,
    (open) => {
      if (open === undefined || open === $panel?.matches(":popover-open")) return;
      if (open) $panel?.showPopover();
      else $panel?.hidePopover();
    },
  );
  return (
    <div
      ref={(el: HTMLElement) => {
        $panel = el;
        props.ref?.(el);
        markSide(el, props.trigger);
      }}
      id={props.id}
      popover={props.open === undefined ? "auto" : "manual"}
      role={props.role}
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
      onToggle={(event: ToggleEvent) => {
        const open = event.newState === "open",
          $trigger = props.trigger();
        if ($trigger?.hasAttribute("aria-expanded"))
          $trigger.setAttribute("aria-expanded", `${open}`);
        props.onToggle?.(open);
      }}
      style={props.anchor ? { "position-anchor": props.anchor } : undefined}
      class={[
        surfaceClass({ overlay: true }),
        "inset-auto m-0 overflow-visible text-fl-fg",
        props.side === "beside"
          ? // its first item level with the anchor, past its padding
            "mx-(--fl-list-pad) -my-(--fl-list-pad) [position-area:inline-end_span-block-end] [position-try-fallbacks:flip-inline,flip-block,flip-inline_flip-block]"
          : props.dropdown
            ? [
                "my-1 min-w-[anchor-size(width)] [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
                props.side === "above"
                  ? "[position-area:block-start_span-inline-end]"
                  : "[position-area:block-end_span-inline-end]",
              ]
            : props.side === "above"
              ? // centred over it, e.g. over selected text, flipped below where there's no room
                "my-1.5 [position-area:block-start] [position-try-fallbacks:flip-block]"
              : [
                  props.side === "point" ? "-mx-1 -my-1" : "my-1",
                  "[position-area:block-end_span-inline-end] [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
                ],
        popupMotion,
        props.class,
      ]}
    >
      {props.children}
    </div>
  );
}

// a Popover's parts, to open and draw it
const PopoverContext = createContext<{
  id: string;
  ref: (el: HTMLElement) => HTMLElement;
  trigger: () => HTMLElement | undefined;
} | null>(null);

const usePopover = (part: string) => {
  const popover = useContext(PopoverContext);
  if (!popover) throw new Error(`${part} goes in a Popover`);
  return popover;
};

// its PopoverTrigger and PopoverContent, its children: anything, e.g. filters or a short form,
// opened beside a Button
export default function Popover(props: {
  /** Its PopoverTrigger, then its PopoverContent. */
  children?: JSX.Element;
}) {
  let $trigger: HTMLElement | undefined;
  return (
    <PopoverContext
      value={{
        id: createUniqueId(),
        ref: (el) => ($trigger = el),
        trigger: () => $trigger,
      }}
    >
      {props.children}
    </PopoverContext>
  );
}

// the Button that opens its Popover, styled and labelled as any other
function PopoverTrigger(props: ComponentProps<typeof Button>) {
  const popover = usePopover("PopoverTrigger");
  return (
    <InMenu
      value={{
        ref: popover.ref,
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": "false",
        commandfor: `${popover.id}-popover`,
        command: "toggle-popover",
        style: { "anchor-name": `--${popover.id}` },
      }}
    >
      <Button {...props} />
    </InMenu>
  );
}

// what a Popover opens, after its PopoverTrigger, so it's read next
function PopoverContent(
  props: ParentProps<{
    /** What it opens, e.g. a few filters or a short form. */
    children?: JSX.Element;
    /** Names it, for screen readers. */
    label: string;
    /** Its size, e.g. `w-72`. */
    class?: Class;
  }>,
) {
  const popover = usePopover("PopoverContent");
  return (
    <Panel
      id={`${popover.id}-popover`}
      anchor={`--${popover.id}`}
      trigger={popover.trigger}
      role="dialog"
      aria-label={props.label}
      class={["p-4", props.class]}
    >
      {props.children}
    </Panel>
  );
}

export { Panel, PopoverContent, PopoverTrigger };
