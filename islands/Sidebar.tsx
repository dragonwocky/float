import Moon from "@lucide/solid/icons/moon";
import PanelLeft from "@lucide/solid/icons/panel-left";
import Sun from "@lucide/solid/icons/sun";
import { dynamic, type JSX } from "@solidjs/web";
import { isShortcut } from "psyche";
import {
  createEffect,
  createSignal,
  createUniqueId,
  onSettled,
  Show,
  type ParentProps,
} from "solid-js";

import { route } from "../router";
import { shortcuts } from "../shortcuts";
import { dark, toggleScheme } from "../theme";
import { buttonProps, type ButtonProps } from "./Button";
import Tooltip, { interestTrigger } from "./Tooltip";

const RAIL = 56,
  // released any narrower, it collapses
  MIN = 120,
  MAX = 400,
  STEP = 16,
  clamp = (width: number, max = Math.min(MAX, innerWidth / 2)) =>
    Math.max(RAIL, Math.min(width, max)),
  // when it's any narrower, it opens over the page
  wide = matchMedia("(min-width: 48rem)"),
  [collapsed, setCollapsed] = createSignal(
    !wide.matches || localStorage.getItem("sp-sidebar-collapsed") === "true",
  ),
  savedWidth = () => Number(localStorage.getItem("sp-sidebar-width")) || 224,
  [width, setWidth] = createSignal(savedWidth()),
  collapse = (to: boolean) => {
    if (wide.matches) localStorage.setItem("sp-sidebar-collapsed", `${to}`);
    setCollapsed(to);
  },
  toggleSidebar = () => collapse(!collapsed()),
  // once a width is settled on, rather than on every move of a drag
  settle = (to: number) => {
    if (to >= MIN) localStorage.setItem("sp-sidebar-width", `${clamp(to)}`);
    setWidth(savedWidth());
    collapse(to < MIN);
  };

// an icon with its label, which moves to the tooltip when the sidebar is collapsed
function SidebarLink(
  props: ButtonProps<{ label: string; shortcut?: { keys: string[]; aria: string } }>,
) {
  const Link = dynamic(() => ("href" in props ? "a" : "button")),
    tip = createUniqueId(),
    // a section stays active on its subpages
    active = () => {
      if (!("href" in props)) return false;
      const path = route().pathname.replace(/\/$/, "");
      return path === props.href || path.startsWith(`${props.href}/`);
    };
  return (
    <>
      <Link
        {...buttonProps(props)}
        aria-label={props.label}
        aria-current={active() ? "page" : undefined}
        aria-keyshortcuts={props.shortcut?.aria}
        interestfor={collapsed() || props.shortcut ? tip : undefined}
        class={[
          "group relative block pl-4 cursor-pointer text-left outline-none",
          interestTrigger,
          props.class,
        ]}
      >
        <div
          class={[
            "flex items-center gap-3 h-8 px-3 rounded-md text-sm",
            // around the entry, rather than the link to the window's edge
            "group-focus-visible:outline-2 outline-sp-accent",
            active()
              ? [
                  "before:absolute before:my-0.5 before:inset-x-1.5 before:inset-y-0",
                  "before:rounded-lg before:bg-sp-accent before:w-1 bg-sp-selected",
                ]
              : "text-sp-muted hover:bg-sp-hover hover:text-sp-fg",
          ]}
        >
          <span class="shrink-0 text-sp-muted [&>svg]:size-4">{props.children}</span>
          {/* squeezed out, rather than removed, as the sidebar narrows */}
          <span class="truncate font-medium">{props.label}</span>
        </div>
      </Link>
      <Tooltip id={tip} side="right" shortcut={props.shortcut?.keys} class={!collapsed() && "pl-1"}>
        {/* already visible when expanded, leaving just the shortcut */}
        <Show when={collapsed()}>{props.label}</Show>
      </Tooltip>
    </>
  );
}

export default function Sidebar(
  props: ParentProps<{
    footer?: JSX.Element;
    // names its links' landmark
    label?: string;
  }>,
) {
  const [narrow, setNarrow] = createSignal(!wide.matches),
    // open over the page, which it makes inert, as a dialog would
    over = () => narrow() && !collapsed(),
    id = createUniqueId(),
    tip = createUniqueId(),
    edge = () => `${collapsed() ? RAIL : width()}px`,
    [dragging, setDragging] = createSignal(false),
    onKeydown = (event: KeyboardEvent) => {
      if (isShortcut(event, "l", { mod: true, shift: true })) {
        event.preventDefault();
        toggleScheme();
      }
      if (event.key === "Escape" && over()) collapse(true);
      if (isShortcut(event, "[", { mod: true }) && event.ctrlKey) {
        event.preventDefault();
        toggleSidebar();
      }
    },
    onResizeKeyDown = (event: KeyboardEvent) => {
      const left = collapsed() ? 0 : Math.max(MIN, width() - STEP),
        to = { ArrowLeft: left, ArrowRight: width() + STEP, Home: MIN, End: MAX }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      settle(to);
    };

  let $aside: HTMLElement | undefined,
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
        setDragging(true);
        setCollapsed(false);
      }
      setWidth(clamp(clientX + grab, max));
    },
    onRelease = () => {
      if (grab !== undefined) settle(width());
      pressed = grab = undefined;
      setDragging(false);
    };

  // closes over the page it's opened
  createEffect(route, () => {
    if (!wide.matches) setCollapsed(true);
  });

  createEffect(over, (over) => {
    for (const $el of $aside?.parentElement?.children ?? [])
      // not dialogs and popovers, which open over it
      if ($el !== $aside && !$el.matches("dialog, [popover]")) ($el as HTMLElement).inert = over;
  });

  onSettled(() => {
    const onWide = () => setNarrow(!wide.matches);
    addEventListener("keydown", onKeydown);
    wide.addEventListener("change", onWide);
    return () => {
      removeEventListener("keydown", onKeydown);
      wide.removeEventListener("change", onWide);
    };
  });

  return (
    <aside
      ref={(el) => ($aside = el)}
      id={id}
      class={[
        "relative shrink-0 md:max-w-1/2 py-3 flex flex-col gap-1",
        "max-md:z-2 max-md:mr-[calc(var(--rail)-var(--edge))] max-md:bg-sp-canvas",
        !collapsed() && "max-md:shadow-lg max-md:ring ring-sp-border",
        // a drag follows the pointer, so only what it settles to is animated
        !dragging()
          && "motion-safe:transition-[width,margin] motion-safe:duration-200 motion-safe:ease-out",
      ]}
      style={{ width: edge(), "--edge": edge(), "--rail": `${RAIL}px` }}
      role={over() ? "dialog" : undefined}
      aria-modal={over() ? "true" : undefined}
      aria-label={over() ? "Sidebar" : undefined}
    >
      <nav aria-label={props.label ?? "Main"} class="flex flex-col gap-1">
        {props.children}
      </nav>
      <SidebarLink
        label={dark() ? "Light theme" : "Dark theme"}
        shortcut={shortcuts.theme}
        onClick={toggleScheme}
        class="mt-auto"
      >
        <Show when={dark()} fallback={<Moon />}>
          <Sun />
        </Show>
      </SidebarLink>
      <SidebarLink
        label={collapsed() ? "Expand sidebar" : "Collapse sidebar"}
        shortcut={shortcuts.sidebar}
        onClick={toggleSidebar}
      >
        <PanelLeft />
      </SidebarLink>
      {props.footer}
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
            "pointer-coarse:hidden absolute z-1 inset-y-3 left-full -ml-1 w-4 cursor-col-resize touch-none",
            interestTrigger,
            // lights the page's border, brightest by the pointer
            "after:absolute after:inset-y-0 after:left-3 after:w-px after:mask-y-from-95%",
            "after:[--from:calc(var(--y,50%)_-_--spacing(51))] after:[--to:calc(var(--y,50%)_+_--spacing(45))]",
            "after:bg-linear-[transparent,var(--color-sp-subtle)_var(--from)_var(--to),transparent]",
            "after:opacity-0 after:transition-opacity hover:after:opacity-100",
            // focused, the whole border is accented in place of an outline
            "outline-none focus-visible:after:opacity-100 focus-visible:after:bg-none focus-visible:after:bg-sp-accent",
          ]}
        />
        <Tooltip
          id={tip}
          side="none"
          // placed without an anchor, which is slow to follow while dragging
          class={[
            "-translate-y-1/2",
            "m-0! left-[calc(var(--edge)_+_--spacing(5))]",
            // half its height, and a margin, from the window's edges
            "top-[clamp(--spacing(7.5),var(--y,50%),calc(100dvh_-_--spacing(7.5)))]",
          ]}
        >
          <div>
            <div>Drag to resize</div>
            <div>Click to {collapsed() ? "expand" : "collapse"}</div>
          </div>
        </Tooltip>
      </div>
    </aside>
  );
}

export { collapsed, SidebarLink, toggleSidebar };
