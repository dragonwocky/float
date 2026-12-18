import type { JSX } from "@solidjs/web";
import { createSignal, For, omit, onCleanup } from "solid-js";

import type { Class } from "../types";

type Axis = "y" | "x";

// which way it scrolls: down, across or both
type Orientation = "vertical" | "horizontal" | "both";

// the sizes and position along one axis, read off the viewport
const along = (el: HTMLElement, axis: Axis) =>
  axis === "y"
    ? { client: el.clientHeight, scroll: el.scrollHeight, at: el.scrollTop }
    : { client: el.clientWidth, scroll: el.scrollWidth, at: el.scrollLeft };

// the only thing that scrolls, so every scrollbar is drawn alike, over the edge rather than
// beside it
export default function ScrollArea(
  props: Omit<JSX.HTMLAttributes<HTMLDivElement>, "class" | "ref" | "onScroll"> & {
    /** What scrolls. */
    children?: JSX.Element;
    /**
     * Which way it scrolls.
     * @default "vertical"
     */
    orientation?: Orientation;
    /**
     * Whether its bars show only while it's hovered, focused or scrolled.
     * @default "hover"
     */
    show?: "hover" | "always";
    /**
     * Names it, and makes it a stop for Tab, so it can be scrolled with keys when nothing in it can
     * be focused.
     */
    label?: string;
    /** Its size, e.g. `h-72`, or `max-h-72` to grow until then; and its edge. */
    class?: Class;
    /** On what scrolls, e.g. snapping or scroll padding. */
    viewport?: Class;
    /** Around what's in it, at least as tall as it, e.g. its padding or layout. */
    content?: Class;
    /** What scrolls, to scroll it. Other attributes, e.g. `role` or `onScroll`, go on it too. */
    ref?: (el: HTMLDivElement) => void;
    /** Called as what's in it scrolls. */
    onScroll?: (event: Event & { currentTarget: HTMLDivElement }) => void;
  },
) {
  const axes = (): Axis[] =>
    ({ vertical: ["y"], horizontal: ["x"], both: ["y", "x"] })[
      props.orientation ?? "vertical"
    ] as Axis[];
  const [scrolling, setScrolling] = createSignal(false);
  // each bar's thumb: its length and offset, as fractions of its track, or none if nothing's hidden
  const [thumbs, setThumbs] = createSignal<Record<Axis, { size: number; at: number } | undefined>>({
    x: undefined,
    y: undefined,
  });
  let $viewport: HTMLElement | undefined, quiet: ReturnType<typeof setTimeout> | undefined;

  const measure = () => {
    if (!$viewport) return;
    const next = { x: undefined, y: undefined } as ReturnType<typeof thumbs>;
    for (const axis of axes()) {
      const { client, scroll, at } = along($viewport, axis);
      if (scroll <= client + 1) continue;
      // never shorter than a tenth, so it can be grabbed in a long list
      const size = Math.max(client / scroll, 0.1);
      next[axis] = { size, at: (at / (scroll - client)) * (1 - size) };
    }
    setThumbs(next);
  };
  const observer = new ResizeObserver(measure);
  onCleanup(() => observer.disconnect());

  const onScroll = (event: Event & { currentTarget: HTMLDivElement }) => {
    props.onScroll?.(event);
    measure();
    setScrolling(true);
    clearTimeout(quiet);
    quiet = setTimeout(() => setScrolling(false), 800);
  };

  // dragging the thumb scrolls by as much as it moves, scaled to what's hidden
  const drag = (axis: Axis) => (event: PointerEvent) => {
    if (!$viewport || event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const thumb = event.currentTarget as HTMLElement,
      track = thumb.parentElement!.getBoundingClientRect(),
      length = axis === "y" ? track.height : track.width,
      start = axis === "y" ? event.clientY : event.clientX,
      from = along($viewport, axis).at,
      size = thumbs()[axis]?.size ?? 1;
    thumb.setPointerCapture(event.pointerId);
    const move = (moved: PointerEvent) => {
      const { client, scroll } = along($viewport!, axis),
        by = ((axis === "y" ? moved.clientY : moved.clientX) - start) / (length * (1 - size));
      $viewport!.scrollTo({ [axis === "y" ? "top" : "left"]: from + by * (scroll - client) });
    };
    thumb.addEventListener("pointermove", move);
    thumb.addEventListener(
      "lostpointercapture",
      () => thumb.removeEventListener("pointermove", move),
      {
        once: true,
      },
    );
  };

  // a click on the track pages towards it, as a native bar's does
  const page = (axis: Axis) => (event: PointerEvent) => {
    if (!$viewport || event.button !== 0) return;
    const track = (event.currentTarget as HTMLElement).getBoundingClientRect(),
      thumb = thumbs()[axis],
      { client } = along($viewport, axis),
      clicked =
        axis === "y"
          ? (event.clientY - track.top) / track.height
          : (event.clientX - track.left) / track.width,
      sign = thumb && clicked < thumb.at ? -1 : 1;
    $viewport.scrollBy({
      [axis === "y" ? "top" : "left"]: sign * client * 0.9,
      behavior: "smooth",
    });
  };

  return (
    // a column, so the viewport fits a max height as well as a height
    <div class={["relative flex flex-col overflow-clip", props.class]}>
      <div
        {...omit(
          props,
          "orientation",
          "show",
          "label",
          "class",
          "viewport",
          "content",
          "ref",
          "onScroll",
          "children",
        )}
        ref={(el) => {
          $viewport = el;
          props.ref?.(el);
          observer.observe(el);
          // what's in it changing size changes how much is hidden
          queueMicrotask(() => el.firstElementChild && observer.observe(el.firstElementChild));
        }}
        role={props.label ? "region" : props.role}
        aria-label={props.label ?? props["aria-label"]}
        tabindex={props.label ? 0 : props.tabindex}
        onScroll={onScroll}
        class={[
          "grow min-h-0 rounded-[inherit]",
          // contained only where it overflows, so a wheel down over a wide table scrolls the page
          thumbs().y && "overscroll-y-contain",
          thumbs().x && "overscroll-x-contain",
          // its own bars hidden, as they'd sit beside what's in it
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          props.orientation === "horizontal"
            ? "overflow-x-auto overflow-y-hidden"
            : props.orientation === "both"
              ? "overflow-auto"
              : "overflow-y-auto overflow-x-hidden",
          props.viewport,
        ]}
      >
        {/* as wide as what's in it, when it scrolls across */}
        <div
          class={[
            "min-h-full",
            props.orientation && props.orientation !== "vertical" && "w-max min-w-full",
            props.content,
          ]}
        >
          {props.children}
        </div>
      </div>
      <For each={axes()}>
        {(axis) => (
          <div
            aria-hidden="true"
            onPointerDown={page(axis)}
            class={[
              "absolute flex p-0.5 touch-none",
              axis === "y"
                ? "top-0 right-0 bottom-0 w-2.5 flex-col"
                : "left-0 right-0 bottom-0 h-2.5 flex-row",
              // shy of the other bar's corner, when both are drawn
              thumbs().x && thumbs().y && (axis === "y" ? "bottom-2.5" : "right-2.5"),
              !thumbs()[axis] && "hidden",
              props.show === "always" || scrolling()
                ? "opacity-100"
                : // its own box's hover, not that of a ScrollArea it's in, e.g. the Page
                  "opacity-0 [:hover>&]:opacity-100 [:focus-within>&]:opacity-100",
              "transition-opacity duration-150 motion-reduce:transition-none",
            ]}
          >
            <div
              onPointerDown={drag(axis)}
              style={
                axis === "y"
                  ? {
                      height: `${(thumbs().y?.size ?? 0) * 100}%`,
                      translate: `0 ${((thumbs().y?.at ?? 0) / (thumbs().y?.size || 1)) * 100}%`,
                    }
                  : {
                      width: `${(thumbs().x?.size ?? 0) * 100}%`,
                      translate: `${((thumbs().x?.at ?? 0) / (thumbs().x?.size || 1)) * 100}% 0`,
                    }
              }
              class={[
                // 3:1 on any surface, so how far it's scrolled shows
                "shrink-0 rounded-full bg-fl-subtle contrast-more:bg-fl-fg hover:bg-fl-muted",
                axis === "y" ? "w-full" : "h-full",
                "forced-colors:bg-[CanvasText]",
              ]}
            />
          </div>
        )}
      </For>
    </div>
  );
}

export { type Orientation as ScrollOrientation };
