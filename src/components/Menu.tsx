import type { JSX } from "@solidjs/web";
import { createUniqueId, type ParentProps } from "solid-js";

import InMenu, { InMenuList } from "./InMenu";
import { Panel } from "./Popover";

declare module "@solidjs/web" {
  namespace JSX {
    // oxlint-disable-next-line no-unused-vars -- merging needs the original type parameter
    interface HTMLAttributes<T> {
      focusgroup?: string;
    }
  }
}

// browsers with focusgroup move between the items with arrow keys, and give them their roles
const native = "focusGroup" in HTMLElement.prototype;

// a list of commands and links, and what the button that opens it needs: Menu's own, or another
// component's, e.g. a Profile. made once, in that component. it opens beside its anchor's style,
// the button or what's seen of it, e.g. a Profile's card inside the Sidebar's padding
const createMenu = (items: () => JSX.Element) => {
  const id = createUniqueId();
  let $trigger: HTMLElement | undefined,
    $menu: HTMLElement | undefined,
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
    <Panel
      ref={(el) => ($menu = el)}
      id={`${id}-menu`}
      anchor={`--${id}`}
      trigger={() => $trigger}
      onToggle={(open) => {
        if (open && !byPointer) entries()[0]?.focus();
        byPointer = false;
      }}
      // padded as a Select's dropdown
      class="p-1.75 min-w-48 max-w-[calc(100vw-1rem)]"
    >
      <div
        focusgroup="menu nomemory"
        role={native ? undefined : "menu"}
        aria-labelledby={`${id}-trigger`}
        onKeyDown={onKeyDown}
        class="flex flex-col"
      >
        <InMenuList value={{ close, role: native ? undefined : "menuitem" }}>{items()}</InMenuList>
      </div>
    </Panel>
  );
  return { trigger, anchor, list };
};

// a list of commands and links, its children, e.g. Buttons, opened by its trigger, a Button, and
// moved through with arrow keys
export default function Menu(props: ParentProps<{ trigger: JSX.Element }>) {
  const { trigger, anchor, list } = createMenu(() => props.children);
  return (
    <>
      <InMenu value={{ ...trigger, style: anchor }}>{props.trigger}</InMenu>
      {list}
    </>
  );
}

// items under a heading of its label, as a Palette's sections are
function MenuGroup(props: ParentProps<{ label: string }>) {
  const id = createUniqueId();
  return (
    <div role="group" aria-labelledby={id} class="flex flex-col">
      <div id={id} class="px-3 pt-3 pb-1.5 text-xs font-medium text-fl-muted">
        {props.label}
      </div>
      {props.children}
    </div>
  );
}

export { createMenu, MenuGroup };
