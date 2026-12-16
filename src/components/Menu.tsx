import { dynamic, type JSX } from "@solidjs/web";
import { createMemo, createUniqueId, For, type ParentProps, Show } from "solid-js";

import { markSide } from "../origin";
import { relative } from "../router";
import { ariaKeys } from "../shortcuts";
import { menuItemClass, popupMotion, surfaceClass } from "../styles";
import Icon from "./Icon";
import InMenu, { InMenuList } from "./InMenu";
import Kbd from "./Kbd";

declare module "@solidjs/web" {
  namespace JSX {
    // oxlint-disable-next-line no-unused-vars -- merging needs the original type parameter
    interface HTMLAttributes<T> {
      focusgroup?: string;
    }
  }
}

// as a Palette's: under its group's name, with its shortcut's keys at its end
type Common = {
  label: string;
  icon?: () => JSX.Element;
  // a heading over it and the entries after it with the same group
  group?: string;
  // its keys, e.g. [mod, "D"], shown as Kbds; pressing them is the caller's to handle
  shortcut?: string[];
  danger?: boolean;
};
type Entry =
  // a target of "_blank" opens a link elsewhere, e.g. another app, in a new tab
  (Common & { href: string; target?: string }) | (Common & { onSelect: () => void });
type MenuItem =
  | Entry
  // between groups of items
  | "separator"
  // a Button, drawn as an item
  | JSX.Element;

// a plain object, rather than what a Button renders
const isEntry = (item: MenuItem): item is Entry =>
  typeof item === "object" && item?.constructor === Object && "label" in item;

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

  // runs of entries with the same group, under its name; the rest, e.g. separators and
  // Buttons, as they are
  const sections = createMemo(() => {
      const runs: { group?: string; items: MenuItem[] }[] = [];
      for (const item of items()) {
        const group = isEntry(item) ? item.group : undefined,
          last = runs.at(-1);
        if (last && last.group === group) last.items.push(item);
        else runs.push({ group, items: [item] });
      }
      return runs;
    }),
    draw = (item: MenuItem) =>
      item === "separator" ? (
        <hr class="my-1.5 -mx-1.75 border-fl-border" />
      ) : isEntry(item) ? (
        <Entry item={item} onSelect={close} />
      ) : (
        item
      );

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
        surfaceClass({ overlay: true }),
        // padded as a Select's dropdown
        "inset-auto m-0 my-1 p-1.75 min-w-48 max-w-[calc(100vw-1rem)]",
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
        <InMenuList
          value={{ close: () => $menu?.hidePopover(), role: native ? undefined : "menuitem" }}
        >
          <For each={sections()}>
            {(section, i) =>
              section.group === undefined ? (
                <For each={section.items}>{draw}</For>
              ) : (
                // named, as a Palette's sections are
                <div role="group" aria-labelledby={`${id}-group-${i()}`} class="flex flex-col">
                  <div
                    id={`${id}-group-${i()}`}
                    class="px-3 pt-3 pb-1.5 text-xs font-medium text-fl-muted"
                  >
                    {section.group}
                  </div>
                  <For each={section.items}>{draw}</For>
                </div>
              )
            }
          </For>
        </InMenuList>
      </div>
    </div>
  );
  return { trigger, anchor, list };
};

// a list of commands and links, opened by a Button, its child, and moved through with arrow keys
export default function Menu(props: ParentProps<{ items: MenuItem[] }>) {
  const { trigger, anchor, list } = createMenu(() => props.items);
  return (
    <>
      <InMenu value={{ ...trigger, style: anchor }}>{props.children}</InMenu>
      {list}
    </>
  );
}

function Entry(props: { item: Entry; onSelect: () => void }) {
  const El = dynamic(() => ("href" in props.item ? "a" : "button"));
  return (
    <El
      href={"href" in props.item ? relative(props.item.href) : undefined}
      target={"href" in props.item ? props.item.target : undefined}
      rel={"href" in props.item && props.item.target === "_blank" ? "noopener" : undefined}
      type={"href" in props.item ? undefined : "button"}
      role={native ? undefined : "menuitem"}
      aria-keyshortcuts={props.item.shortcut && ariaKeys(props.item.shortcut)}
      // hover and focus are one item
      onPointerMove={(event: PointerEvent) => (event.currentTarget as HTMLElement).focus()}
      onClick={() => {
        props.onSelect();
        if ("onSelect" in props.item) props.item.onSelect();
      }}
      class={menuItemClass(props.item.danger)}
    >
      {/* as wide without an icon, so labels line up */}
      <Icon class="w-[1.15em]">{props.item.icon?.()}</Icon>
      <span class="grow truncate">{props.item.label}</span>
      <Show when={props.item.shortcut}>
        {(keys) => (
          <span class="flex gap-1">
            <For each={keys()}>{(key) => <Kbd>{key}</Kbd>}</For>
          </span>
        )}
      </Show>
    </El>
  );
}

export { createMenu, type MenuItem };
