import { DisplayIcon } from "@solar-icons/solid-v2/bold/display";
import { MoonIcon } from "@solar-icons/solid-v2/bold/moon";
import { SidebarIcon } from "@solar-icons/solid-v2/bold/sidebar";
import { SunIcon } from "@solar-icons/solid-v2/bold/sun";
import { dynamic, type JSX } from "@solidjs/web";
import {
  createContext,
  createEffect,
  createSignal,
  createUniqueId,
  flush,
  onCleanup,
  onSettled,
  Show,
  type ParentProps,
  untrack,
} from "solid-js";

import { useLocale } from "../locale";
import { duration } from "../motion";
import { route, relative } from "../router";
import { ariaKeys, ctrl, isShortcut, mod } from "../shortcuts";
import { stored } from "../storage";
import { buttonProps, type ButtonProps, interestTrigger } from "../styles";
import { theme, setTheme, type ThemeChoice } from "../theme";
import type { Class } from "../types";
import Icon from "./Icon";
import ScrollArea from "./ScrollArea";
import { seenSection } from "./Section";
import Select from "./Select";
import Tooltip from "./Tooltip";

// on a wide window, whether it's collapsed and how wide it is: the app's, given to Sidebar, which
// is drawn once, so its props are read through it; or kept in the browser's storage
let own: {
  collapsed?: () => boolean;
  setCollapsed?: (collapsed: boolean) => void;
  width?: () => number;
  setWidth?: (width: number) => void;
  // called before it opens over the page
  opening?: () => void;
} = {};

// an icon link, between the sidebar's padding
const RAIL = 72,
  // released any narrower, it collapses
  MIN = 120,
  MAX = 400,
  STEP = 16,
  clamp = (width: number, max = Math.min(MAX, innerWidth / 2)) =>
    Math.max(RAIL, Math.min(width, max)),
  // when it's any narrower, it's a bar above the page, and opens over it
  wide = matchMedia("(min-width: 48rem)"),
  [narrow, setNarrow] = createSignal(!wide.matches),
  // on a wide window, whether it's collapsed and how wide it is: the app's, given to Sidebar, or
  // kept in the browser's storage

  [storedCollapsed, setStoredCollapsed] = createSignal(
    stored.get("fl-sidebar-collapsed") === "true",
  ),
  [storedWidth, setStoredWidth] = createSignal(Number(stored.get("fl-sidebar-width")) || 224),
  // on a narrow window, whether it's open over the page, apart from either
  [opened, setOpened] = createSignal(false),
  // still drawn over it, as it slides out
  [leaving, setLeaving] = createSignal(false),
  // most of the way in the first third, then settling, so it's quick without a jolt
  SLIDE = 220,
  EASE = "cubic-bezier(0.32, 0.72, 0, 1)",
  close = () =>
    untrack(() => {
      if (!opened()) return;
      setLeaving(narrow() && !!duration(SLIDE));
      setOpened(false);
    }),
  // its width as it's dragged, until it's settled
  [dragged, setDragged] = createSignal<number>(),
  collapsed = () =>
    dragged() === undefined
    && (narrow() ? !opened() && !leaving() : (own.collapsed ?? storedCollapsed)()),
  width = () => dragged() ?? (own.width ?? storedWidth)(),
  // collapsed to a bar above the page, rather than a rail beside it
  bar = () => narrow() && collapsed(),
  // collapsed to a rail beside the page, too narrow for more than an icon, e.g. a brand's version
  railed = () => !narrow() && collapsed(),
  collapse = (to: boolean) => {
    if (narrow()) {
      if (to) return close();
      own.opening?.();
      return void setOpened(true);
    }
    const set = own.setCollapsed;
    if (set) return set(to);
    stored.set("fl-sidebar-collapsed", `${to}`);
    setStoredCollapsed(to);
  },
  toggleSidebar = () => collapse(narrow() ? opened() : !collapsed()),
  // once a width is settled on, rather than on every move of a drag
  settle = (to: number) => {
    if (to >= MIN) {
      const set = own.setWidth;
      if (set) set(clamp(to));
      else {
        stored.set("fl-sidebar-width", `${clamp(to)}`);
        setStoredWidth(clamp(to));
      }
    }
    setDragged(undefined);
    collapse(to < MIN);
  };

// whether it's collapsed, for what's in its footer, e.g. a Profile; null outside it
const InSidebar = createContext<(() => boolean) | null>(null);

// an icon with its label, which moves to the tooltip when the sidebar is collapsed
function SidebarItem(
  props: ButtonProps<{
    /** Its icon, e.g. a Solar icon. */
    children?: JSX.Element;
    /** Its text, or its tooltip when collapsed. */
    label: string;
    /** Its keys, as on a Button. */
    shortcut?: string[];
    /** Shown as current, e.g. for a page that isn't its `href`. */
    current?: boolean;
    /**
     * Kept on the bar above the page on narrow windows, e.g. search: at its end, or `"start"`,
     * beside the sidebar's toggle.
     */
    bar?: boolean | "start";
  }>,
) {
  const Link = dynamic(() => ("href" in props ? "a" : "button")),
    tip = createUniqueId(),
    // a section stays active on its subpages
    active = () => {
      if (props.current) return true;
      if (!("href" in props)) return false;
      const [before, hash] = props.href.split("#"),
        [page, query] = before.split("?");
      // a link to a tab, e.g. /settings?tab=billing, is while it's open
      const params = new URLSearchParams(query);
      for (const [name, value] of params)
        if (route().searchParams.get(name) !== value) return false;
      // a link to a Section, e.g. /#billing, is while it's the one in view
      if (hash !== undefined) return (!page || route().pathname === page) && seenSection() === hash;
      // without trailing slashes, so the root's is "", which no other page is under
      const path = route().pathname.replace(/\/$/, ""),
        href = page.replace(/\/$/, "");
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
          bar()
            ? // over the theme's, so a touch on one is never the other's
              ["pl-0 z-1", props.bar !== "start" && "order-last"]
            : "pl-4",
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
            <Icon tone="muted">{props.children}</Icon>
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
function SidebarGroup(
  props: ParentProps<{
    /** SidebarItems. */
    children?: JSX.Element;
    /** What its links are. */
    label: string;
    /** What it shows as when collapsed. */
    icon?: JSX.Element;
    /** An overview of its pages. */
    href?: string;
    /** For position. */
    class?: Class;
  }>,
) {
  const id = createUniqueId(),
    // whether one of its links is the page open, read once they've updated
    [inside, setInside] = createSignal(false);
  let $links: HTMLDivElement | undefined;
  createEffect(
    () => [route(), seenSection()],
    () => {
      requestAnimationFrame(() => setInside(!!$links?.querySelector("[aria-current=page]")));
    },
  );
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
        <SidebarItem label={props.label} href={props.href!} current={inside()}>
          {props.icon}
        </SidebarItem>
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

const themes = [
  { value: "light", label: "lightTheme", icon: () => <SunIcon /> },
  { value: "dark", label: "darkTheme", icon: () => <MoonIcon /> },
  { value: "system", label: "systemTheme", icon: () => <DisplayIcon /> },
] as const;

// a Select drawn as an Item: the chosen theme's icon, and its label unless collapsed
function Theme(props: { class?: Class; scroll: () => HTMLDivElement | undefined }) {
  const words = useLocale();
  return (
    <Select
      label={words.theme}
      hideLabel
      aria-keyshortcuts={ariaKeys([mod, "⇧", "L"])}
      value={theme()}
      setValue={(value) => {
        const scroll = props.scroll();
        const top = scroll?.scrollTop;
        setTheme(value as ThemeChoice);
        if (scroll && top !== undefined) {
          requestAnimationFrame(() => {
            scroll.scrollTop = top;
          });
        }
      }}
      options={themes.map((theme) => ({ ...theme, label: words[theme.label] }))}
      // drawn as an Item beside it
      trigger={(theme) => (
        <span
          data-theme-icon
          class={[
            "flex items-center gap-3 min-w-0 w-full h-8 rounded-md text-sm font-medium",
            bar() ? "px-2" : "px-3",
            "text-fl-muted group-hover:bg-fl-hover group-hover:text-fl-fg",
          ]}
        >
          <Icon tone="muted">{theme?.icon?.()}</Icon>
          <span class={["truncate", (collapsed() || bar()) && "hidden"]}>{theme?.label}</span>
        </span>
      )}
      // at the foot of the sidebar; from the bar, at the top, below it
      side={bar() ? undefined : "above"}
      class={["block", bar() ? "pl-0" : "pl-4", props.class]}
    />
  );
}

export default function Sidebar(
  props: ParentProps<{
    /** SidebarItems, and SidebarGroups of them. */
    children?: JSX.Element;
    /**
     * The app's mark, e.g. an `<img>` 16px square with alt text: atop the sidebar, or centred on
     * the bar on narrow windows. It links to the app's root.
     */
    brand?: JSX.Element;
    /** Below the toggles, e.g. a Profile. */
    footer?: JSX.Element;
    /**
     * Names its links' navigation landmark.
     * @default "Main"
     */
    label?: string;
    /**
     * On a wide window, whether it's collapsed to a rail; the app's, given this or `setCollapsed`,
     * in place of local storage's `fl-sidebar-collapsed`. On a narrow one, it's a bar above the
     * page, opened over it, whatever this is.
     */
    collapsed?: boolean;
    /**
     * Called as it's collapsed or expanded on a wide window, by its button, its shortcut or
     * dragging its edge.
     */
    setCollapsed?: (collapsed: boolean) => void;
    /**
     * Its width in px, on a wide window, expanded; the app's, given this or `setWidth`, in place of
     * local storage's `fl-sidebar-width`.
     * @default 224
     */
    width?: number;
    /** Called with its width once its edge is dragged or moved with the arrow keys. */
    setWidth?: (width: number) => void;
    /** For position. */
    class?: Class;
  }>,
) {
  const words = useLocale();
  own = {
    collapsed:
      props.collapsed === undefined && !props.setCollapsed ? undefined : () => !!props.collapsed,
    get setCollapsed() {
      return props.setCollapsed;
    },
    width: props.width === undefined && !props.setWidth ? undefined : () => props.width ?? 224,
    get setWidth() {
      return props.setWidth;
    },
    // a still copy of the bar, as it's the bar itself that opens
    opening: () => {
      if (!$aside || !$place || !bar()) return;
      const copy = $aside.cloneNode(true) as HTMLElement;
      for (const $el of [copy, ...copy.querySelectorAll("[id]")]) $el.removeAttribute("id");
      $place.replaceChildren(copy);
    },
  };
  onCleanup(() => (own = {}));
  const // drawn over the page
    over = () => narrow() && !collapsed(),
    // open over it, making it inert, as a dialog would, until it starts to slide out
    modal = () => narrow() && opened(),
    id = createUniqueId(),
    tip = createUniqueId(),
    edge = () => `${collapsed() ? RAIL : width()}px`,
    onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && modal()) collapse(true);
      if (isShortcut(event, "[", { mod: true }) && event.ctrlKey) {
        event.preventDefault();
        toggleSidebar();
      }
    },
    // the page is inert while it's open over it, so a click there lands on what holds them both;
    // dialogs and popovers opened over it are left open
    onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (modal() && !$aside?.contains(target) && !target.closest("dialog, [popover]"))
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
    $place: HTMLDivElement | undefined,
    $nav: HTMLElement | undefined,
    $scroll: HTMLDivElement | undefined,
    $bar: HTMLDivElement | undefined,
    // where the accent bar is, in the nav's scrolled coordinates
    at: { x: number; y: number; height: number } | undefined,
    // where the press began, until it moves enough to be a drag
    pressed: number | undefined,
    // the edge's distance from the pointer, so it doesn't jump to it
    grab: number | undefined,
    max = MAX,
    // a drag's release also fires a click
    moved = false;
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
        moved = true;
      }
      setDragged(clamp(clientX + grab, max));
    },
    onRelease = () => {
      if (grab !== undefined) settle(width());
      pressed = grab = undefined;
    };

  const showCurrent = () =>
    $aside?.querySelector("nav [aria-current=page]")?.scrollIntoView({ block: "nearest" });
  // closes over the page it's opened, and keeps the link to it in view
  createEffect(route, () => {
    close();
    requestAnimationFrame(showCurrent);
  });
  // and to the section scrolled to
  createEffect(seenSection, () => void requestAnimationFrame(showCurrent));

  // given the link clicked, it slides before the new page draws, not after; the first shown
  // wins, as a group's links can all be current
  const placeBar = (slide: boolean, clicked?: Element) => {
    if (!$nav || !$bar) return;
    // none on the bar, where it'd cover a link's icon, nor anywhere to slide from as it's opened
    const current = bar()
      ? undefined
      : (clicked
        ?? [...$nav.querySelectorAll("[aria-current=page]")].find(
          (el) => el.getClientRects().length,
        ));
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
    if (!$nav) return;
    const current = new MutationObserver(() => placeBar(true)),
      resized = new ResizeObserver(() => placeBar(false));
    // class too, as links are hidden and shown as it collapses
    current.observe($nav, { subtree: true, attributeFilter: ["aria-current", "class"] });
    resized.observe($nav);
    placeBar(false);
    return () => {
      current.disconnect();
      resized.disconnect();
    };
  });

  let sliding: Animation | undefined;
  createEffect(modal, (modal) => {
    // from where it is, if it's turned back partway
    const from = sliding && $aside && getComputedStyle($aside).translate,
      ms = duration(SLIDE);
    sliding?.cancel();
    sliding = undefined;
    if (modal) setLeaving(false);
    if (!$aside || !ms || (!modal && !untrack(leaving))) return;
    const slide = $aside.animate(
      { translate: modal ? [from ?? "-100%", "0"] : [from ?? "0", "-100%"] },
      { duration: ms, easing: EASE, fill: "both" },
    );
    sliding = slide;
    slide.onfinish = () => {
      setLeaving(false);
      // it's the bar again before it's back in place
      flush();
      slide.cancel();
      sliding = undefined;
    };
  });
  // the bar's copy isn't drawn by solid, and the theme can be changed while it's shown
  createEffect(
    () => themes.find(({ value }) => value === theme())!.icon() as Element,
    (icon) => $place?.querySelector("[data-theme-icon] svg")?.replaceWith(icon),
  );
  createEffect(modal, (modal) => {
    for (const $el of $aside?.parentElement?.children ?? [])
      // not dialogs and popovers, which open over it
      if ($el !== $aside && $el !== $place && !$el.matches("dialog, [popover]"))
        ($el as HTMLElement).inert = modal;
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
          "md:hidden fixed inset-0 z-1 bg-fl-scrim transition-opacity duration-220 ease-[cubic-bezier(0.32,0.72,0,1)]",
          !modal() && "opacity-0 pointer-events-none",
        ]}
      />
      {/* holds the bar's place, and a copy of it, while it's open over the page, so nothing moves or
          disappears; isolated, so the copy is under the backdrop */}
      <div
        ref={(el) => ($place = el)}
        aria-hidden="true"
        inert
        class={over() ? "shrink-0 h-11 isolate" : "hidden"}
      />
      <aside
        ref={(el) => ($aside = el)}
        id={id}
        class={[
          "shrink-0 md:max-w-1/2 flex gap-1",
          bar() ? "items-center px-2 py-1.5 overflow-x-clip" : "flex-col",
          // one or the other: in tailwind's order, relative would win
          over()
            ? "fixed inset-y-0 left-0 z-2 max-w-[calc(100%-3rem)] bg-fl-canvas bg-(image:--fl-grain) shadow-lg ring ring-fl-border"
            : "relative",
          props.class,
        ]}
        style={{ width: bar() ? undefined : edge(), "--edge": edge() }}
        role={modal() ? "dialog" : undefined}
        aria-modal={modal() ? "true" : undefined}
        aria-label={modal() ? words.sidebar : undefined}
      >
        {/* the brand and links scroll; on the bar, nothing does */}
        <ScrollArea
          ref={(el) => ($scroll = el)}
          class={
            bar()
              ? "contents!"
              : [
                  // on desktop, level with the Page beside it, which has a margin of 2
                  "grow min-h-0 md:mt-2",
                  // its bar out into the page's margin, against the page's edge
                  !over() && "-mr-2",
                ]
          }
          viewport={bar() && "contents!"}
          // padded from the window's edge, so the accent bar beside the links is clear of it, and
          // as much from the page's, so they're clear of their scrollbar
          content={bar() ? "contents!" : "flex flex-col gap-1 pt-3 md:pt-1 px-2"}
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
              {/* the app's home, as a site's logo is */}
              <a
                href={relative("/")}
                class={[
                  "flex rounded-md focus-visible:outline-2 outline-fl-accent",
                  !bar() && "px-3",
                ]}
              >
                {props.brand}
              </a>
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
            aria-label={props.label ?? words.main}
            class={[
              // on the bar, its links are placed around the sidebar's toggle and the theme's
              bar() ? "contents" : "relative flex grow shrink-0 flex-col gap-1 pr-2",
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
        </ScrollArea>
        {/* under the links, so they scroll short of it, and so does its bar; as far from them as their
          groups are from each other */}
        <div
          class={
            bar()
              ? "contents"
              : // over the page, as far in as the links, which keep clear of their scrollbar
                ["shrink-0 flex flex-col gap-1 pt-3 pb-3 pl-2", over() ? "pr-4" : "pr-2"]
          }
        >
          {/* as wide as the items beside it, which safari doesn't make it */}
          <Theme class={bar() && "ml-auto w-8"} scroll={() => $scroll} />
          <SidebarItem
            label={collapsed() ? words.expandSidebar : words.collapseSidebar}
            shortcut={[ctrl, "["]}
            onClick={toggleSidebar}
            bar="start"
            class={bar() && "order-first"}
          >
            <SidebarIcon />
          </SidebarItem>
          {/* in line with the items above, but not a Menu's list, which opens over the page. hidden on
            the bar, not removed, so it doesn't load again each time it's opened */}
          <div
            class={[
              "flex-col gap-1 pl-4 empty:hidden [&>:not([popover])]:px-3",
              bar() ? "hidden" : "flex",
            ]}
          >
            <InSidebar value={collapsed}>{props.footer}</InSidebar>
          </div>
        </div>
        {/* a button, so it can have a tooltip; over the sidebar's edge to the page's */}
        <div class="contents" style={{ "--edge": edge() }}>
          <button
            type="button"
            role="separator"
            aria-label={words.resizeSidebar}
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
              moved = false;
            }}
            onPointerMove={onPointerMove}
            onLostPointerCapture={onRelease}
            onClick={() => {
              if (!moved) toggleSidebar();
              moved = false;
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
              <div>{words.dragToResize}</div>
              <div>{collapsed() ? words.clickToExpand : words.clickToCollapse}</div>
            </div>
          </Tooltip>
        </div>
      </aside>
    </>
  );
}

export { collapsed, InSidebar, toggleSidebar, railed, SidebarGroup, SidebarItem };
