import type { JSX } from "@solidjs/web";
import { createUniqueId, Show, useContext, type ComponentProps, type ParentProps } from "solid-js";

import { groupHeadingClass, listPad } from "../styles";
import type { Class } from "../types";
import Button from "./Button";
import InMenu, { InMenuList, MenuContext } from "./InMenu";
import { Panel } from "./Popover";
import ScrollArea from "./ScrollArea";

declare module "@solidjs/web" {
  namespace JSX {
    // oxlint-disable-next-line no-unused-vars -- merging needs the original type parameter
    interface HTMLAttributes<T> {
      focusgroup?: string;
    }
  }
}

type Orientation = "vertical" | "horizontal";

// browsers with focusgroup move between the items with arrow keys, and give them their roles
const native = "focusGroup" in HTMLElement.prototype;

// what a trigger needs to open a Menu, and its list, made once, so a ContextMenu's point or a
// submenu's side can stand in for a button
const createMenu = (
  options: {
    // the list a submenu's in, which closes with it once an item's chosen
    parent?: { close: () => void; orientation?: Orientation } | null;
    point?: () => HTMLElement | undefined;
  } = {},
) => {
  const id = createUniqueId(),
    // a submenu of a column opens at its side; of a row, below it, as a menu does
    beside = !!options.parent && options.parent.orientation !== "horizontal";
  // whether its items are a row, moved through with the left and right arrow keys
  let across = () => false;
  let $trigger: HTMLElement | undefined,
    $menu: HTMLElement | undefined,
    $list: HTMLElement | undefined,
    // where focus goes back to when it closes, without a trigger, e.g. a ContextMenu's
    $return: HTMLElement | undefined,
    // only keyboard opens move focus into the menu
    byPointer = false,
    // what's been typed to jump to an item, cleared after a pause
    typed = "",
    pause: ReturnType<typeof setTimeout> | undefined;
  // its own items, not those of a submenu in it
  const entries = () =>
      [...($menu?.querySelectorAll<HTMLElement>("a, button") ?? [])].filter(
        (item) => !item.hasAttribute("disabled") && item.closest("[popover]") === $menu,
      ),
    // its own, back to what opened it, e.g. a submenu's, by the left arrow key
    back = () => {
      $menu?.hidePopover();
      ($trigger ?? $return)?.focus({ focusVisible: false } as FocusOptions);
    },
    // once an item's chosen: the menus it's in too, which hide those open in them
    close = () => (options.parent ? options.parent.close() : back()),
    // the next item from the focused one whose text starts with what's been typed
    jump = (all: HTMLElement[], at: number, key: string) => {
      clearTimeout(pause);
      pause = setTimeout(() => (typed = ""), 500);
      typed += key.toLowerCase();
      // a key pressed again steps through the items it starts
      const from = typed.length === 1 || typed === key.repeat(typed.length) ? at + 1 : at,
        query = typed === key.repeat(typed.length) ? key.toLowerCase() : typed;
      return [...all.slice(from), ...all.slice(0, from)].find((item) =>
        item.textContent?.trim().toLowerCase().startsWith(query),
      );
    },
    onKeyDown = (event: KeyboardEvent) => {
      const all = entries(),
        at = all.indexOf(document.activeElement as HTMLElement),
        last = all.length - 1;
      // on the list itself, e.g. a ContextMenu's opened by a click: arrows go to either end
      if (at < 0 && event.target === event.currentTarget) {
        const end = {
          [across() ? "ArrowRight" : "ArrowDown"]: all[0],
          Home: all[0],
          [across() ? "ArrowLeft" : "ArrowUp"]: all[last],
          End: all[last],
        }[event.key];
        if (end) {
          event.preventDefault();
          end.focus();
        }
        return;
      }
      if (at < 0) return;
      if (beside && event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopPropagation();
        return back();
      }
      const printable =
          event.key.length === 1
          && event.key !== " "
          && !event.ctrlKey
          && !event.metaKey
          && !event.altKey,
        next = printable
          ? jump(all, at, event.key)
          : all[
              {
                Home: 0,
                End: last,
                ...(native
                  ? {}
                  : {
                      [across() ? "ArrowRight" : "ArrowDown"]: at < last ? at + 1 : 0,
                      [across() ? "ArrowLeft" : "ArrowUp"]: at > 0 ? at - 1 : last,
                    }),
              }[event.key] ?? -1
            ];
      if (!next) return;
      event.preventDefault();
      next.focus();
    };

  // a submenu's opens with the arrow towards where it opens, as a menu's opens downwards
  const opener = beside ? "ArrowRight" : "ArrowDown";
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
      if (event.key !== opener) return;
      event.preventDefault();
      event.stopPropagation();
      if ($menu?.matches(":popover-open")) entries()[0]?.focus();
      else $trigger?.click();
    },
  };

  const anchor = { "anchor-name": `--${id}` };

  // opens it without a trigger, e.g. at a ContextMenu's point; focus goes back to from
  const show = (from: HTMLElement | undefined, pointer: boolean) => {
    $return = from;
    byPointer = pointer;
    if ($menu?.matches(":popover-open")) $menu.hidePopover();
    $menu?.showPopover();
    // without a trigger to keep it, focus is on the list, so keys reach it
    if (pointer) $list?.focus({ focusVisible: false } as FocusOptions);
  };

  // its items, named by its label, or by its trigger's text without one
  const List = (
    props: ParentProps<{ label?: string; orientation?: Orientation; class?: Class }>,
  ) => {
    across = () => props.orientation === "horizontal";
    const items = () => (
      <div
        ref={(el) => ($list = el)}
        tabindex={options.point ? -1 : undefined}
        focusgroup={across() ? "menu inline nomemory" : "menu nomemory"}
        role={native ? undefined : "menu"}
        aria-orientation={across() ? "horizontal" : undefined}
        aria-labelledby={props.label ? undefined : `${id}-trigger`}
        aria-label={props.label}
        onKeyDown={onKeyDown}
        class={["flex outline-none", across() ? "items-center gap-0.5" : "flex-col"]}
      >
        <InMenuList
          value={{
            close,
            role: native ? undefined : "menuitem",
            get orientation() {
              return props.orientation;
            },
          }}
        >
          {props.children}
        </InMenuList>
      </div>
    );
    return (
      <Panel
        ref={(el) => ($menu = el)}
        id={`${id}-menu`}
        anchor={`--${id}`}
        trigger={() => $trigger ?? options.point?.()}
        side={beside ? "beside" : options.point ? "point" : undefined}
        onToggle={(open) => {
          if (open && !byPointer) entries()[0]?.focus();
          // closed by a click outside or Escape, without a trigger to go back to
          else if (!open && !$trigger && $return && !document.activeElement?.closest("[popover]"))
            $return.focus({ focusVisible: false } as FocusOptions);
          byPointer = false;
        }}
        // a column is 12rem at least, unless given its own width
        class={[
          listPad,
          props.class ?? (!across() && "min-w-48"),
          "max-w-[calc(100vw-1rem)]",
          // a long one opens on the side with more room, and scrolls within it, rather than
          // being pushed over its trigger
          !beside
            && !across()
            && "open:flex flex-col max-h-[calc(100%-0.5rem)] [position-try-order:most-block-size]",
        ]}
      >
        {/* a column scrolls, up and down only; a row's as wide as its items */}
        <Show when={!across()} fallback={items()}>
          <ScrollArea class="min-h-0">{items()}</ScrollArea>
        </Show>
      </Panel>
    );
  };
  return { trigger, anchor, List, show };
};

// a part used outside its parent says so, rather than drawing what can't open
const useMenu = (part: string) => {
  const menu = useContext(MenuContext);
  if (!menu) throw new Error(`${part} goes in a Menu or a ContextMenu`);
  return menu;
};

// its MenuTrigger and MenuItems, its children; among another's items, it's a submenu, opened at
// their side
export default function Menu(props: {
  /** Its MenuTrigger, then its MenuItems. */
  children?: JSX.Element;
}) {
  const menu = createMenu({ parent: useContext(InMenuList) });
  return <MenuContext value={menu}>{props.children}</MenuContext>;
}

// the Button that opens its Menu, styled and labelled as any other
function MenuTrigger(props: ComponentProps<typeof Button>) {
  const menu = useMenu("MenuTrigger");
  return (
    <InMenu value={{ ...menu.trigger, style: menu.anchor }}>
      <Button {...props} />
    </InMenu>
  );
}

// a Menu's items, after its MenuTrigger, so they're read next
function MenuItems(
  props: ParentProps<{
    /**
     * Buttons, drawn as items, each closing it once clicked, a link with an `href`, and red with
     * `variant="danger"`; a Separator between groups; and a MenuGroup for a named group. A Button's
     * `shortcut` shows at its end, rather than in a tooltip; handle pressing it yourself, e.g. with
     * `isShortcut`. A Button with `pressed` is ticked or not, a disabled one is skipped, and a Menu
     * among them is a submenu, opened at their side, and with the right arrow key.
     */
    children?: JSX.Element;
    /** Names it, for screen readers, in place of its trigger's name. */
    label?: string;
    /**
     * A column, or a row, e.g. a toolbar's toggles, moved through with the left and right arrow
     * keys. In a row, an icon's item is square, a ticked one is filled rather than ticked, its
     * shortcut is in its tooltip, a Separator runs up and down, and a submenu opens below its item.
     * @default "vertical"
     */
    orientation?: Orientation;
    /**
     * Its width, in place of a column's 12rem at least, e.g. `min-w-0` for short items, such as
     * times.
     */
    class?: Class;
  }>,
) {
  const { List } = useMenu("MenuItems");
  return (
    <List label={props.label} orientation={props.orientation} class={props.class}>
      {props.children}
    </List>
  );
}

// items under a heading of its label, as a Palette's sections are
function MenuGroup(
  props: ParentProps<{
    /** Its items: Buttons. */
    children?: JSX.Element;
    /** Its heading. */
    label: string;
  }>,
) {
  const id = createUniqueId();
  return (
    <div role="group" aria-labelledby={id} class="flex flex-col">
      <div id={id} class={groupHeadingClass}>
        {props.label}
      </div>
      {props.children}
    </div>
  );
}

export { createMenu, MenuGroup, MenuItems, MenuTrigger };
