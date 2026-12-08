import Moon from "@lucide/solid/icons/moon";
import PanelLeft from "@lucide/solid/icons/panel-left";
import Sun from "@lucide/solid/icons/sun";
import SunMoon from "@lucide/solid/icons/sun-moon";
import { dynamic, type JSX } from "@solidjs/web";
import {
  createContext,
  createEffect,
  createSignal,
  createUniqueId,
  For,
  onSettled,
  Show,
  type ParentProps,
} from "solid-js";

import { duration } from "../motion";
import { route, relative } from "../router";
import { scheme, setScheme, type SchemeChoice } from "../scheme";
import { ariaKeys, ctrl, isShortcut, mod } from "../shortcuts";
import { stored } from "../storage";
import {
  buttonProps,
  type ButtonProps,
  interestTrigger,
  pickerClass,
  styledSelect,
} from "../styles";
import type { Class } from "../types";
import Tooltip from "./Tooltip";

const RAIL = 56,
  // released any narrower, it collapses
  MIN = 120,
  MAX = 400,
  STEP = 16,
  clamp = (width: number, max = Math.min(MAX, innerWidth / 2)) =>
    Math.max(RAIL, Math.min(width, max)),
  // when it's any narrower, it's a bar above the page, and opens over it
  wide = matchMedia("(min-width: 48rem)"),
  [narrow, setNarrow] = createSignal(!wide.matches),
  [collapsed, setCollapsed] = createSignal(
    !wide.matches || stored.get("fl-sidebar-collapsed") === "true",
  ),
  // collapsed to a bar above the page, rather than a rail beside it
  bar = () => narrow() && collapsed(),
  savedWidth = () => Number(stored.get("fl-sidebar-width")) || 224,
  [width, setWidth] = createSignal(savedWidth()),
  collapse = (to: boolean) => {
    if (wide.matches) stored.set("fl-sidebar-collapsed", `${to}`);
    setCollapsed(to);
  },
  toggleSidebar = () => collapse(!collapsed()),
  // once a width is settled on, rather than on every move of a drag
  settle = (to: number) => {
    if (to >= MIN) stored.set("fl-sidebar-width", `${clamp(to)}`);
    setWidth(savedWidth());
    collapse(to < MIN);
  };

// whether it's collapsed, for what's in its footer, e.g. a Profile; null outside it
const InSidebar = createContext<(() => boolean) | null>(null);

// an icon with its label, which moves to the tooltip when the sidebar is collapsed
function Item(
  props: ButtonProps<{
    label: string;
    shortcut?: string[];
    // shown as current, e.g. for a group whose page is open
    current?: boolean;
    // kept on the bar above the page on narrow windows, e.g. search
    bar?: boolean;
  }>,
) {
  const Link = dynamic(() => ("href" in props ? "a" : "button")),
    tip = createUniqueId(),
    // a section stays active on its subpages
    active = () => {
      if (props.current) return true;
      if (!("href" in props)) return false;
      // without trailing slashes, so the root's is "", which no other page is under
      const path = route().pathname.replace(/\/$/, ""),
        href = props.href.replace(/\/$/, "");
      return path === href || (!!href && path.startsWith(`${href}/`));
    };
  return (
    <>
      <Link
        {...buttonProps(props)}
        aria-label={props.label}
        aria-current={active() ? "page" : undefined}
        aria-keyshortcuts={props.shortcut && ariaKeys(props.shortcut)}
        // a link without an icon has nothing to show on the collapsed rail
        data-icon={props.children ? "" : undefined}
        interestfor={collapsed() || props.shortcut ? tip : undefined}
        class={[
          "group relative block cursor-pointer text-left outline-none",
          interestTrigger,
          bar() ? "pl-0" : "pl-4",
          ((!props.children && collapsed()) || (bar() && !props.bar)) && "hidden",
          props.class,
        ]}
      >
        <div
          class={[
            "flex items-center gap-3 h-8 rounded-md text-sm",
            bar() ? "px-2" : "px-3",
            // around the entry, rather than the link to the window's edge
            "group-focus-visible:outline-2 outline-fl-accent",
            // the accent bar beside it is the nav's, which slides between them
            active() ? "bg-fl-selected" : "text-fl-muted hover:bg-fl-hover hover:text-fl-fg",
          ]}
        >
          <Show when={props.children}>
            <span class="shrink-0 text-fl-muted [&>svg]:size-4">{props.children}</span>
          </Show>
          {/* squeezed out, rather than removed, as the sidebar narrows */}
          <span class={["truncate font-medium", bar() && "hidden"]}>{props.label}</span>
        </div>
      </Link>
      <Tooltip
        id={tip}
        side={bar() ? "bottom" : "right"}
        shortcut={props.shortcut}
        class={!collapsed() && "pl-1"}
      >
        {/* already visible when expanded, leaving just the shortcut */}
        <Show when={collapsed()}>{props.label}</Show>
      </Tooltip>
    </>
  );
}

// links under a label; collapsed, it shows only as its icon, linking to an overview of them
function Group(
  props: ParentProps<{
    label: string;
    // what it shows as when collapsed; without them, only its links with icons show
    icon?: JSX.Element;
    // an overview of its pages, which its heading links to, as its breadcrumb does
    href?: string;
    class?: Class;
  }>,
) {
  const id = createUniqueId(),
    // whether one of its links is the page open, read once they've updated
    [inside, setInside] = createSignal(false);
  let $links: HTMLDivElement | undefined;
  createEffect(route, () => {
    requestAnimationFrame(() => setInside(!!$links?.querySelector("[aria-current=page]")));
  });
  return (
    <div
      role="group"
      aria-labelledby={id}
      class={[
        "flex flex-col gap-1",
        // space for its label, which the rail doesn't show, so its icons sit evenly with the rest
        collapsed() ? !props.icon && "not-has-data-icon:hidden" : "pt-4",
        bar() && "hidden",
        props.class,
      ]}
    >
      <Show
        when={collapsed() && props.icon && props.href}
        fallback={
          <p
            id={id}
            class={[
              "flex items-center h-8 pl-7 pr-3 text-xs font-medium text-fl-muted",
              // still names the group on the rail
              collapsed() && "sr-only",
            ]}
          >
            {/* plain text on the rail, where it's only read, so there's nothing hidden to tab to */}
            <Show
              when={!collapsed() && props.href}
              fallback={<span class="truncate">{props.label}</span>}
            >
              {(href) => (
                <a href={relative(href())} class="truncate hover:text-fl-fg">
                  {props.label}
                </a>
              )}
            </Show>
          </p>
        }
      >
        <Item label={props.label} href={props.href!} current={inside()}>
          {props.icon}
        </Item>
        <span id={id} hidden>
          {props.label}
        </span>
      </Show>
      <div ref={(el) => ($links = el)} class="contents">
        {props.children}
      </div>
    </div>
  );
}

const themes: { value: SchemeChoice; label: string; icon: () => JSX.Element }[] = [
  { value: "light", label: "Light theme", icon: () => <Sun /> },
  { value: "dark", label: "Dark theme", icon: () => <Moon /> },
  { value: "system", label: "System theme", icon: () => <SunMoon /> },
];

// a select drawn as an Item: the chosen theme's icon, and its label unless collapsed. where the
// browser can't draw it, e.g. Firefox, its own select is laid unseen over the same
function Theme(props: { class?: Class; scroll: () => HTMLDivElement | undefined }) {
  const chosen = () => themes.find((theme) => theme.value === scheme())!;
  return (
    <div class={["block", bar() ? "pl-0" : "pl-4", props.class]}>
      <div class="relative">
        <select
          aria-label="Theme"
          aria-keyshortcuts={ariaKeys([mod, "⇧", "L"])}
          value={scheme()}
          onChange={(event) => {
            const scroll = props.scroll();
            const top = scroll?.scrollTop;
            setScheme(event.currentTarget.value as SchemeChoice);
            if (scroll && top !== undefined) {
              requestAnimationFrame(() => {
                scroll.scrollTop = top;
              });
            }
          }}
          class={
            styledSelect
              ? [
                  "[appearance:base-select] flex items-center w-full h-8 rounded-md text-sm font-medium cursor-pointer",
                  bar() ? "px-2" : "px-3",
                  "text-fl-muted hover:bg-fl-hover hover:text-fl-fg focus-visible:outline-2 outline-fl-accent",
                  "[&::picker-icon]:hidden",
                  pickerClass,
                  // as a Menu's width; it opens upwards, except from the bar, so slides from below
                  "open:[&::picker(select)]:min-w-48",
                  !bar() && "[&::picker(select)]:[--fl-slide:0.5rem]",
                ]
              : "peer absolute inset-0 w-full opacity-0 cursor-pointer"
          }
        >
          {/* inert as the browser already has it, said outright for audits that don't know */}
          <button type="button" inert class="flex items-center w-full min-w-0">
            <selectedcontent
              class={[
                "flex items-center gap-3 min-w-0 [&>svg]:size-4 [&>svg]:shrink-0",
                // squeezed out, as an Item's label is
                (collapsed() || bar()) && "[&>span]:hidden",
              ]}
            />
          </button>
          <For each={themes}>
            {(theme) => (
              <option
                value={theme.value}
                class={[
                  "flex items-center gap-2 px-2 py-1.5 rounded-[calc(var(--radius-lg)-var(--spacing))]",
                  "text-sm font-normal text-fl-fg cursor-pointer outline-none",
                  "hover:bg-fl-hover focus-visible:bg-fl-hover [&>svg]:size-[1.15em]",
                  "[&::checkmark]:order-1 [&::checkmark]:ml-auto [&::checkmark]:text-fl-accent",
                ]}
              >
                {theme.icon()}
                <span class="truncate">{theme.label}</span>
              </option>
            )}
          </For>
        </select>
        <Show when={!styledSelect}>
          <div
            aria-hidden="true"
            class={[
              "pointer-events-none flex items-center gap-3 h-8 rounded-md text-sm font-medium",
              bar() ? "px-2" : "px-3",
              "text-fl-muted peer-hover:bg-fl-hover peer-hover:text-fl-fg",
              "peer-focus-visible:outline-2 outline-fl-accent [&>svg]:size-4 [&>svg]:shrink-0",
            ]}
          >
            {chosen().icon()}
            <span class={["truncate", (collapsed() || bar()) && "hidden"]}>{chosen().label}</span>
          </div>
        </Show>
      </div>
    </div>
  );
}

export default function Sidebar(
  props: ParentProps<{
    // the app's mark: atop the sidebar, or centred on the bar
    brand?: JSX.Element;
    footer?: JSX.Element;
    // names its links' landmark
    label?: string;
    class?: Class;
  }>,
) {
  const // open over the page, which it makes inert, as a dialog would
    over = () => narrow() && !collapsed(),
    id = createUniqueId(),
    tip = createUniqueId(),
    edge = () => `${collapsed() ? RAIL : width()}px`,
    onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && over()) collapse(true);
      if (isShortcut(event, "[", { mod: true }) && event.ctrlKey) {
        event.preventDefault();
        toggleSidebar();
      }
    },
    // the page is inert while it's open over it, so a click there lands on what holds them both;
    // dialogs and popovers opened over it are left open
    onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (over() && !$aside?.contains(target) && !target.closest("dialog, [popover]"))
        collapse(true);
    },
    onResizeKeyDown = (event: KeyboardEvent) => {
      const left = collapsed() ? 0 : Math.max(MIN, width() - STEP),
        to = { ArrowLeft: left, ArrowRight: width() + STEP, Home: MIN, End: MAX }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      settle(to);
    };

  let $aside: HTMLElement | undefined,
    $nav: HTMLElement | undefined,
    $scroll: HTMLDivElement | undefined,
    $foot: HTMLDivElement | undefined,
    $bar: HTMLDivElement | undefined,
    // where the accent bar is, in the nav's scrolled coordinates
    at: { x: number; y: number; height: number } | undefined,
    // where the press began, until it moves enough to be a drag
    pressed: number | undefined,
    // the edge's distance from the pointer, so it doesn't jump to it
    grab: number | undefined,
    max = MAX,
    // a drag's release also fires a click
    dragged = false;
  // reads no layout, which would be worked out twice a frame: clientX and clientY rather than
  // offsetX and offsetY, and the sizes as they were when the drag began
  const onPointerMove = (event: PointerEvent & { currentTarget: HTMLButtonElement }) => {
      const { currentTarget: handle, clientX, clientY } = event;
      handle.parentElement?.style.setProperty("--y", `${clientY}px`);
      if (pressed === undefined || !$aside) return;
      if (grab === undefined) {
        if (Math.abs(clientX - pressed) < 3) return;
        grab = $aside.offsetWidth - clientX;
        max = Math.min(MAX, innerWidth / 2);
        dragged = true;
        setCollapsed(false);
      }
      setWidth(clamp(clientX + grab, max));
    },
    onRelease = () => {
      if (grab !== undefined) settle(width());
      pressed = grab = undefined;
    };

  // closes over the page it's opened, and keeps the link to it in view
  createEffect(route, () => {
    if (!wide.matches) setCollapsed(true);
    requestAnimationFrame(() =>
      $aside?.querySelector("nav [aria-current=page]")?.scrollIntoView({ block: "nearest" }),
    );
  });

  // beside the current link, sliding there from the last as the page changes; groups' links can
  // all be current, e.g. a group's icon on the rail, so the first shown is. given the link
  // clicked, it starts before the page it opens is drawn, rather than once it has been
  const placeBar = (slide: boolean, clicked?: Element) => {
    if (!$nav || !$bar) return;
    const current =
      clicked
      ?? [...$nav.querySelectorAll("[aria-current=page]")].find((el) => el.getClientRects().length);
    $bar.hidden = !current;
    if (!current) return void (at = undefined);
    const nav = $nav.getBoundingClientRect(),
      link = current.getBoundingClientRect(),
      // inset as the link's own background is: 6px in, 2px from each end
      to = {
        x: link.left - nav.left + $nav.scrollLeft + 6,
        y: link.top - nav.top + $nav.scrollTop + 2,
        height: link.height - 4,
      },
      from = at;
    at = to;
    Object.assign($bar.style, { translate: `${to.x}px ${to.y}px`, height: `${to.height}px` });
    // quicker than a tab's background, as it's only a hint of where the page came from
    const ms = duration(80);
    // translate alone, which runs off the main thread while the page is drawn; links are as tall
    if (slide && from && ms && (from.x !== to.x || from.y !== to.y))
      $bar.animate(
        { translate: [`${from.x}px ${from.y}px`, `${to.x}px ${to.y}px`] },
        { duration: ms, easing: "ease" },
      );
  };
  onSettled(() => {
    if (!$nav || !$foot) return;
    const current = new MutationObserver(() => placeBar(true)),
      resized = new ResizeObserver(() => {
        // links scrolled to, e.g. by focus, stop above the actions rather than under them
        $foot!.parentElement!.style.scrollPaddingBottom = `${$foot!.offsetHeight}px`;
        placeBar(false);
      });
    // class too, as links are hidden and shown as it collapses
    current.observe($nav, { subtree: true, attributeFilter: ["aria-current", "class"] });
    resized.observe($nav);
    resized.observe($foot);
    placeBar(false);
    return () => {
      current.disconnect();
      resized.disconnect();
    };
  });

  createEffect(over, (over) => {
    for (const $el of $aside?.parentElement?.children ?? [])
      // not dialogs and popovers, which open over it
      if ($el !== $aside && !$el.matches("dialog, [popover]")) ($el as HTMLElement).inert = over;
  });

  onSettled(() => {
    const onWide = () => setNarrow(!wide.matches);
    addEventListener("keydown", onKeydown);
    addEventListener("click", onClick);
    wide.addEventListener("change", onWide);
    return () => {
      removeEventListener("keydown", onKeydown);
      removeEventListener("click", onClick);
      wide.removeEventListener("change", onWide);
    };
  });

  return (
    <>
      {/* a modal's backdrop, over the page while it's inert */}
      <div
        aria-hidden="true"
        class={[
          "md:hidden fixed inset-0 z-1 bg-fl-scrim transition-opacity",
          !over() && "opacity-0 pointer-events-none",
        ]}
      />
      {/* holds the bar's place while it's open over the page, so the page doesn't move up */}
      <div aria-hidden="true" class={over() ? "shrink-0 h-11" : "hidden"} />
      <aside
        ref={(el) => ($aside = el)}
        id={id}
        class={[
          "shrink-0 md:max-w-1/2 flex gap-1",
          bar() ? "items-center px-2 py-1.5" : "flex-col",
          // one or the other: in tailwind's order, relative would win
          over()
            ? "fixed inset-y-0 left-0 z-2 max-w-[calc(100%-3rem)] bg-fl-canvas shadow-lg ring ring-fl-border"
            : "relative",
          props.class,
        ]}
        style={{ width: bar() ? undefined : edge(), "--edge": edge() }}
        role={over() ? "dialog" : undefined}
        aria-modal={over() ? "true" : undefined}
        aria-label={over() ? "Sidebar" : undefined}
      >
        {/* all of it scrolls, so the scrollbar runs its full height; on the bar, only links do */}
        <div
          ref={(el) => ($scroll = el)}
          class={
            bar()
              ? "contents"
              : [
                  // on desktop, as tall as the Page beside it, which has a margin of 2
                  "grow min-h-0 flex flex-col gap-1 pt-3 md:my-2 md:pt-1 overflow-y-auto overflow-x-hidden overscroll-contain",
                  // its scrollbar out into the page's margin, against the page's edge
                  !over() && "-mr-2",
                ]
          }
        >
          <Show when={props.brand}>
            {/* in line with the links' icons, as an Item is padded */}
            <div
              class={
                bar()
                  ? "absolute left-1/2 -translate-x-1/2 flex items-center h-8"
                  : // not squeezed by the links when they overflow, which would move them as it collapses
                    "shrink-0 flex items-center h-8 pl-4 mb-3"
              }
            >
              <div class={["flex", !bar() && "px-3"]}>{props.brand}</div>
            </div>
          </Show>
          <nav
            ref={(el) => ($nav = el)}
            // before the router's, on the document, opens the page; those it leaves to the browser,
            // e.g. a new tab, don't move it
            onClick={(event) => {
              const link = (event.target as Element).closest("a[href]");
              if (
                link
                && !event.button
                && !event.metaKey
                && !event.ctrlKey
                && !event.shiftKey
                && !event.altKey
              )
                placeBar(true, link);
            }}
            aria-label={props.label ?? "Main"}
            class={[
              "relative flex gap-1",
              // on the bar: the sidebar's toggle, then the theme's, then these, e.g. search, at the end
              bar()
                ? "items-center order-last min-h-0 -my-1 py-1 overflow-y-auto overflow-x-hidden overscroll-contain"
                : "grow shrink-0 flex-col pr-2",
            ]}
          >
            {props.children}
            {/* last, so it's drawn over the links, which are positioned */}
            <div
              ref={(el) => ($bar = el)}
              aria-hidden="true"
              hidden
              class="absolute top-0 left-0 w-1 rounded-lg bg-fl-accent pointer-events-none"
            />
          </nav>
          {/* over the links as they scroll; as far from them as their groups are from each other */}
          <div
            ref={(el) => ($foot = el)}
            class={
              bar()
                ? "contents"
                : "sticky bottom-0 z-1 shrink-0 flex flex-col gap-1 pt-3 pb-3 md:pb-1 pr-2 bg-fl-canvas"
            }
          >
            <Theme class={bar() && "ml-auto"} scroll={() => $scroll} />
            <Item
              label={collapsed() ? "Expand sidebar" : "Collapse sidebar"}
              shortcut={[ctrl, "["]}
              onClick={toggleSidebar}
              bar
              class={bar() && "order-first"}
            >
              <PanelLeft />
            </Item>
            <Show when={!bar()}>
              <InSidebar value={collapsed}>{props.footer}</InSidebar>
            </Show>
          </div>
        </div>
        {/* a button, so it can have a tooltip; over the sidebar's edge to the page's */}
        <div class="contents" style={{ "--edge": edge() }}>
          <button
            type="button"
            role="separator"
            aria-label="Resize sidebar"
            aria-orientation="vertical"
            aria-controls={id}
            interestfor={tip}
            aria-valuenow={collapsed() ? 0 : Math.round(width())}
            aria-valuemin={0}
            aria-valuemax={MAX}
            onPointerDown={(event) => {
              // right and middle clicks aren't drags
              if (event.button) return;
              event.preventDefault();
              event.currentTarget.setPointerCapture(event.pointerId);
              pressed = event.clientX;
              dragged = false;
            }}
            onPointerMove={onPointerMove}
            onLostPointerCapture={onRelease}
            onClick={() => {
              if (!dragged) toggleSidebar();
              dragged = false;
            }}
            onKeyDown={onResizeKeyDown}
            class={[
              // over the page, whose border it lights
              bar() && "hidden",
              "pointer-coarse:hidden absolute z-1 inset-y-3 left-full -ml-1 w-4 cursor-col-resize touch-none",
              interestTrigger,
              // lights the page's border, brightest by the pointer
              "after:absolute after:inset-y-0 after:left-3 after:w-px after:mask-y-from-95%",
              "after:[--from:calc(var(--y,50%)-(--spacing(51)))] after:[--to:calc(var(--y,50%)+(--spacing(45)))]",
              "after:bg-linear-[transparent,var(--color-fl-subtle)_var(--from)_var(--to),transparent]",
              "after:opacity-0 after:transition-opacity hover:after:opacity-100",
              // focused, the whole border is accented in place of an outline
              "outline-none focus-visible:after:opacity-100 focus-visible:after:bg-none focus-visible:after:bg-fl-accent",
            ]}
          />
          <Tooltip
            id={tip}
            side="none"
            // placed without an anchor, which is slow to follow while dragging
            class={[
              "-translate-y-1/2",
              "m-0! left-[calc(var(--edge)+(--spacing(5)))]",
              // half its height, and a margin, from the window's edges
              "top-[clamp(--spacing(7.5),var(--y,50%),calc(100dvh-(--spacing(7.5))))]",
            ]}
          >
            <div>
              <div>Drag to resize</div>
              <div>Click to {collapsed() ? "expand" : "collapse"}</div>
            </div>
          </Tooltip>
        </div>
      </aside>
    </>
  );
}

export { collapsed, Group, InSidebar, Item, toggleSidebar };
