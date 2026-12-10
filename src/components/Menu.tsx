import { dynamic, type JSX } from "@solidjs/web";
import { createUniqueId, For, type ParentProps } from "solid-js";

import { markSide } from "../origin";
import { relative } from "../router";
import { buttonClass, popupMotion, surfaceClass } from "../styles";
import type { Class } from "../types";
import Icon from "./Icon";

declare module "@solidjs/web" {
  namespace JSX {
    // oxlint-disable-next-line no-unused-vars -- merging needs the original type parameter
    interface HTMLAttributes<T> {
      focusgroup?: string;
    }
  }
}

type MenuItem =
  // a target of "_blank" opens a link elsewhere, e.g. another app, in a new tab
  | { label: string; icon?: () => JSX.Element; danger?: boolean; href: string; target?: string }
  | { label: string; icon?: () => JSX.Element; danger?: boolean; onSelect: () => void }
  // between groups of items
  | "separator";

// browsers with focusgroup move between the items with arrow keys, and give them their roles
const native = "focusGroup" in HTMLElement.prototype;

// a list of commands and links, and what the button that opens it needs: Menu's own, or another
// component's, e.g. a Profile. made once, in that component. it opens beside its anchor's style,
// the button or what's seen of it, e.g. a Profile's card inside the Sidebar's padding
const createMenu = (items: () => MenuItem[]) => {
  const id = createUniqueId();
  let $trigger: HTMLElement | undefined,
    $menu: HTMLDivElement | undefined,
    // only keyboard opens move focus into the menu
    byPointer = false;
  const entries = () =>
      [...($menu?.querySelectorAll<HTMLElement>("a, button") ?? [])].filter(
        (item) => !item.hasAttribute("disabled"),
      ),
    close = () => {
      $menu?.hidePopover();
      $trigger?.focus({ focusVisible: false } as FocusOptions);
    },
    onKeyDown = (event: KeyboardEvent) => {
      const all = entries(),
        at = all.indexOf(document.activeElement as HTMLElement),
        last = all.length - 1,
        next = {
          Home: 0,
          End: last,
          ...(native ? {} : { ArrowDown: at < last ? at + 1 : 0, ArrowUp: at > 0 ? at - 1 : last }),
        }[event.key];
      if (next === undefined || at < 0) return;
      event.preventDefault();
      all[next]?.focus();
    };

  const trigger = {
    ref: (el: HTMLElement) => ($trigger = el),
    id: `${id}-trigger`,
    type: "button" as const,
    "aria-haspopup": "menu" as const,
    "aria-expanded": "false" as const,
    commandfor: `${id}-menu`,
    command: "toggle-popover" as const,
    onPointerDown: () => (byPointer = true),
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== "ArrowDown") return;
      event.preventDefault();
      if ($menu?.matches(":popover-open")) entries()[0]?.focus();
      else $trigger?.click();
    },
  };

  const anchor = { "anchor-name": `--${id}` };

  // straight after its trigger, so it's read next
  const list = (
    <div
      style={{ "position-anchor": `--${id}` }}
      ref={(el) => {
        $menu = el;
        markSide(el, () => $trigger);
      }}
      id={`${id}-menu`}
      popover="auto"
      onToggle={(event) => {
        const open = (event as ToggleEvent).newState === "open";
        $trigger?.setAttribute("aria-expanded", `${open}`);
        if (open && !byPointer) entries()[0]?.focus();
        byPointer = false;
      }}
      class={[
        surfaceClass({ overlay: true, pad: "tight" }),
        "inset-auto m-0 my-1 min-w-48 max-w-[calc(100vw-1rem)]",
        "[position-area:block-end_span-inline-end] [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
        popupMotion,
      ]}
    >
      <div
        focusgroup="menu nomemory"
        role={native ? undefined : "menu"}
        aria-labelledby={`${id}-trigger`}
        onKeyDown={onKeyDown}
        class="flex flex-col"
      >
        <For each={items()}>
          {(item) =>
            item === "separator" ? (
              <hr class="my-1 -mx-1 border-fl-border" />
            ) : (
              <Entry item={item} onSelect={close} />
            )
          }
        </For>
      </div>
    </div>
  );
  return { trigger, anchor, list };
};

// a button that opens a list of commands and links, moved through with arrow keys
export default function Menu(
  props: ParentProps<{
    items: MenuItem[];
    // labels a trigger that's only an icon
    label?: string;
    accent?: boolean;
    // on its button
    class?: Class;
  }>,
) {
  const { trigger, anchor, list } = createMenu(() => props.items);
  return (
    <>
      <button
        {...trigger}
        style={anchor}
        aria-label={props.label}
        data-bone
        class={[buttonClass(props.accent), "aria-expanded:bg-fl-selected", props.class]}
      >
        {props.children}
      </button>
      {list}
    </>
  );
}

function Entry(props: { item: Exclude<MenuItem, "separator">; onSelect: () => void }) {
  const El = dynamic(() => ("href" in props.item ? "a" : "button"));
  return (
    <El
      href={"href" in props.item ? relative(props.item.href) : undefined}
      target={"href" in props.item ? props.item.target : undefined}
      rel={"href" in props.item && props.item.target === "_blank" ? "noopener" : undefined}
      type={"href" in props.item ? undefined : "button"}
      role={native ? undefined : "menuitem"}
      // hover and focus are one item
      onPointerMove={(event: PointerEvent) => (event.currentTarget as HTMLElement).focus()}
      onClick={() => {
        props.onSelect();
        if ("onSelect" in props.item) props.item.onSelect();
      }}
      class={[
        "flex items-center gap-2 px-2 py-1.5 rounded-(--fl-inner) text-sm text-left cursor-pointer",
        "outline-none focus:bg-fl-hover",
        props.item.danger && "text-fl-danger",
      ]}
    >
      {/* as wide without an icon, so labels line up */}
      <Icon class="w-[1.15em]">{props.item.icon?.()}</Icon>
      <span class="truncate">{props.item.label}</span>
    </El>
  );
}

export { createMenu, type MenuItem };
