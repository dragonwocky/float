import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { MinusIcon } from "@solar-icons/solid-v2/bold/minus";
import { FullScreenIcon } from "@solar-icons/solid-v2/linear/full-screen";
import type { JSX } from "@solidjs/web";
import {
  createContext,
  createEffect,
  createMemo,
  createSignal,
  flush,
  untrack,
  useContext,
  type ParentProps,
} from "solid-js";

import { useLocale } from "../locale";
import { arrange, type Box, type Point } from "../spread";
import type { Class } from "../types";
import Button from "./Button";
import ControlGroup from "./ControlGroup";
import Icon from "./Icon";
import ScrollArea from "./ScrollArea";

const // around them all, to clear the controls floating over the canvas
  EDGE = 96,
  // left of and above the items, if they don't fit in the canvas
  MARGIN = 40,
  SIZE = { width: 4096, height: 3072 },
  DOTS = 16,
  MIN_ZOOM = 0.25,
  MAX_ZOOM = 2,
  ZOOM_STEP = 1.25;

const Place = createContext<{
  zoom: () => number;
  selected: (id: string) => boolean;
  grab: (id: string) => void;
  drop: (id: string) => void;
  // its place in the stacking order
  z: (id: string) => number;
  at: (id: string) => Point;
  // its box's, unless it isn't shown
  height: (id: string) => number | undefined;
  limit: (id: string, by: Point) => Point;
  move: (id: string, by: Point) => void;
}>();

// follows the mouse from where it's pressed, once it's moved too far to be a click
const drag = (on: { start?: () => void; move: (by: Point) => void; end?: () => void }) => {
  let from: Point | undefined,
    moving = false;
  return {
    onPointerDown: (event: PointerEvent) => {
      event.stopPropagation();
      if (event.pointerType !== "mouse" || event.button) return;
      from = { x: event.clientX, y: event.clientY };
    },
    onPointerMove: (event: PointerEvent & { currentTarget: HTMLElement }) => {
      // released before it was captured
      if (!event.buttons) from = undefined;
      if (!from) return;
      const by = { x: event.clientX - from.x, y: event.clientY - from.y };
      if (!moving) {
        if (Math.hypot(by.x, by.y) < 4) return;
        moving = true;
        // also keeps links in it from being clicked on release
        event.currentTarget.setPointerCapture(event.pointerId);
        on.start?.();
      }
      on.move(by);
    },
    onLostPointerCapture: () => {
      from = undefined;
      if (moving) on.end?.();
      moving = false;
    },
  };
};

// spreads items out over a surface that scrolls both ways, or is dragged with a mouse
export default function Canvas(
  props: ParentProps<{
    /** CanvasLayers, one for each box, by `id`. */
    children?: JSX.Element;
    /** What it shows. */
    label: string;
    /**
     * `{ id, width, height }`: each item's size, which it places without overlaps, and draws at
     * least as tall. As they change, items already there stay where they are, by their left
     * edges and the middles of their heights, and the view with them. Only those that a new or
     * larger one would be over are pushed out of its way.
     */
    boxes: Box[];
    /**
     * All items are placed again, and brought into view, when this changes, e.g. a count of the
     * times they've been filtered.
     */
    arrangement?: unknown;
    /**
     * Where in the window a new item goes, e.g. where a ContextMenu that adds one was opened, with
     * any others around it. Without it, they're as near the middle as is free.
     */
    near?: Point;
    /** Where items have been dragged to, to keep. */
    moved: Record<string, Point>;
    /** Called when one is moved, or pushed or resized once it has been. */
    setMoved: (moved: Record<string, Point>) => void;
    /** For size and position. */
    class?: Class;
  }>,
) {
  const words = useLocale();
  let $canvas: HTMLDivElement | undefined,
    $items: HTMLElement | undefined,
    from = { left: 0, top: 0 };
  type Layout = {
    arrangement: unknown;
    // whether those there before were left where they were
    kept: boolean;
    boxes: Map<string, Box>;
    at: Record<string, Point>;
  };
  // a point in the window, from the middle of the items
  const toItems = ({ x, y }: Point) => {
    const { left, top, width, height } = $items!.getBoundingClientRect();
    return { x: (x - left - width / 2) / zoom(), y: (y - top - height / 2) / zoom() };
  };
  // placed again when what's shown changes, but not when one's dragged
  const layout = createMemo<Layout>((last) => {
      const { arrangement, boxes } = props,
        // the first are brought into view
        kept = !!last?.boxes.size && arrangement === last.arrangement;
      return {
        arrangement,
        kept,
        boxes: new Map(boxes.map((box) => [box.id, box])),
        at: untrack(() =>
          kept
            ? arrange(boxes, props.moved, last, props.near && toItems(props.near))
            : arrange(boxes, props.moved),
        ),
      };
    }),
    placed = () => layout().at,
    position = (id: string) => props.moved[id] ?? placed()[id],
    // found by id on every move of a drag
    boxes = () => layout().boxes,
    height = (id: string) => boxes().get(id)?.height,
    // 0,0 is the middle; it only grows to fit items, and never by dragging
    size = createMemo<{ width: number; height: number }>(
      (last = SIZE) => {
        const all = props.boxes.map((box) => ({ ...box, ...placed()[box.id] })),
          reach = (from: "x" | "y", length: "width" | "height") =>
            Math.max(
              last[length],
              ...all.map((box) => 2 * (EDGE + Math.max(-box[from], box[from] + box[length]))),
            );
        return { width: reach("x", "width"), height: reach("y", "height") };
      },
      { equals: (a, b) => a.width === b.width && a.height === b.height },
    ),
    at = (id: string) => {
      const { x, y } = position(id) ?? { x: 0, y: 0 };
      return { x: size().width / 2 + x, y: size().height / 2 + y };
    },
    // keeps it within the edges
    limit = (id: string, by: Point) => {
      const box = boxes().get(id)!,
        { x, y } = at(id),
        within = (by: number, from: number, length: number, total: number) =>
          Math.max(EDGE - from, Math.min(by, total - EDGE - length - from));
      return {
        x: within(by.x, x, box.width, size().width),
        y: within(by.y, y, box.height, size().height),
      };
    },
    move = (id: string, by: Point) => {
      const { x, y } = position(id);
      props.setMoved({ ...props.moved, [id]: { x: x + by.x, y: y + by.y } });
    };

  let dragged = false;
  // a click selects until the next; a drag only until it's dropped
  const [clicked, select] = createSignal<string>(),
    [grabbed, setGrabbed] = createSignal<string>(),
    selected = (id: string) => id === clicked() || id === grabbed(),
    grab = (id: string) => {
      dragged = true;
      setGrabbed(id);
    },
    // the order layers were dropped in, last on top; one being dragged is above them all
    [stack, setStack] = createSignal<Record<string, number>>({}),
    top = () => Math.max(0, ...Object.values(stack())),
    z = (id: string) => (id === grabbed() ? top() + 1 : (stack()[id] ?? 0)),
    drop = (id: string) => {
      setStack({ ...stack(), [id]: top() + 1 });
      setGrabbed();
    },
    onClick = (event: MouseEvent) => {
      // a drag's release also fires a click
      if (dragged) return;
      const layer = (event.target as Element).closest<HTMLElement>("[data-layer]");
      select(layer?.dataset.layer);
    };

  // a frame's wheel movement, zoomed by at once
  let wheel: { by: number; at: Point } | undefined;
  const [zoom, setZoom] = createSignal(1),
    // around a point in the window, or the middle of the canvas
    zoomTo = (to: number, at?: Point) => {
      if (!$canvas) return;
      const { left, top, width, height } = $canvas.getBoundingClientRect(),
        x = at ? at.x - left : width / 2,
        y = at ? at.y - top : height / 2,
        next = Math.max(MIN_ZOOM, Math.min(to, MAX_ZOOM)),
        scale = next / zoom(),
        { scrollLeft, scrollTop } = $canvas;
      setZoom(next);
      flush();
      $canvas.scrollTo((scrollLeft + x) * scale - x, (scrollTop + y) * scale - y);
    },
    // browsers report a trackpad's pinch as ctrl and the wheel
    onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      // a wheel moves much further at once than a pinch
      const by = Math.max(-25, Math.min(event.deltaY, 25));
      // added up and zoomed once a frame, as a pinch sends several in one, and each zoom lays out
      if (!wheel)
        requestAnimationFrame(() => {
          const { by, at } = wheel!;
          wheel = undefined;
          zoomTo(zoom() * Math.exp(-by / 100), at);
        });
      wheel = { by: (wheel?.by ?? 0) + by, at: { x: event.clientX, y: event.clientY } };
    },
    onKeyDown = (event: KeyboardEvent) => {
      // leave the browser's own shortcuts
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === "Escape") return select();
      const to = {
        "+": zoom() * ZOOM_STEP,
        "=": zoom() * ZOOM_STEP,
        "-": zoom() / ZOOM_STEP,
        "0": 1,
      }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      zoomTo(to);
    };

  // where two fingers last were, and their distance and the zoom when they began
  let pinch: { apart: number; zoom: number; middle: Point } | undefined;
  const fingers = ({ touches: [a, b] }: TouchEvent) => ({
      apart: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
      middle: { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 },
    }),
    onTouch = (event: TouchEvent) => {
      pinch = event.touches.length === 2 ? { ...fingers(event), zoom: zoom() } : undefined;
    },
    onTouchMove = (event: TouchEvent) => {
      if (!pinch || event.touches.length !== 2) return;
      event.preventDefault();
      const { apart, middle } = fingers(event);
      $canvas?.scrollBy(pinch.middle.x - middle.x, pinch.middle.y - middle.y);
      pinch.middle = middle;
      zoomTo((pinch.zoom * apart) / pinch.apart, middle);
    };
  // once, as it keeps track of the press
  const handlers = drag({
    start: () => {
      dragged = true;
      from = { left: $canvas!.scrollLeft, top: $canvas!.scrollTop };
    },
    move: ({ x, y }) => $canvas?.scrollTo(from.left - x, from.top - y),
  });
  // where everything is: from its top left, and its size
  const bounds = () => {
      if (!props.boxes.length) return;
      const all = props.boxes.map((box) => ({ ...box, ...at(box.id) })),
        x = Math.min(...all.map((box) => box.x)),
        y = Math.min(...all.map((box) => box.y));
      return {
        x,
        y,
        width: Math.max(...all.map((box) => box.x + box.width)) - x,
        height: Math.max(...all.map((box) => box.y + box.height)) - y,
      };
    },
    // all of them in view, at 100% or as near as they fit, and centred, as the corner is empty; from
    // the top left of them, if they don't fit
    fit = () => {
      const items = untrack(bounds);
      if (!items || !$canvas) return;
      const { clientWidth, clientHeight } = $canvas,
        scale = Math.max(
          MIN_ZOOM,
          Math.min(
            1,
            (clientWidth - MARGIN * 2) / items.width,
            (clientHeight - MARGIN * 2) / items.height,
          ),
        );
      setZoom(scale);
      flush();
      $canvas.scrollTo(
        items.x * scale - Math.max(MARGIN, (clientWidth - items.width * scale) / 2),
        items.y * scale - Math.max(MARGIN, (clientHeight - items.height * scale) / 2),
      );
    };
  // those that were dragged, and have been resized or pushed since
  createEffect(
    () => layout().at,
    (at) => {
      const moved = untrack(() => props.moved),
        now = Object.entries(at).filter(
          ([id, { x, y }]) => moved[id] && (moved[id].x !== x || moved[id].y !== y),
        );
      if (now.length) props.setMoved({ ...moved, ...Object.fromEntries(now) });
    },
  );
  // starts with the items in view, and stays there while they're kept
  createEffect(
    () => ({ kept: layout().kept, size: size() }),
    ({ kept, size }, last) => {
      // after the effects run, as fit flushes the zoom before it scrolls, which it can't in one
      if (!kept) return void queueMicrotask(fit);
      if (!last || size === last.size) return;
      // it grows around its middle, so what's in view moves by half of that
      const scale = untrack(zoom) / 2;
      $canvas?.scrollBy(
        (size.width - last.size.width) * scale,
        (size.height - last.size.height) * scale,
      );
    },
  );
  return (
    <div
      class={[
        "relative grow min-h-0 flex",
        // the canvas's focus ring, drawn over its layers rather than under them
        "after:absolute after:inset-0 after:z-10 after:pointer-events-none after:-outline-offset-2 after:outline-fl-accent has-[>*>[tabindex]:focus-visible]:after:outline-2",
        props.class,
      ]}
    >
      <ScrollArea
        orientation="both"
        ref={(el) => {
          $canvas = el;
          // not passive, to stop the browser zooming the page
          el.addEventListener("wheel", onWheel, { passive: false });
          el.addEventListener("touchmove", onTouchMove, { passive: false });
        }}
        // for the keys that zoom
        tabindex="0"
        role="group"
        aria-label={words.zoomable(props.label)}
        onKeyDown={onKeyDown}
        onTouchStart={onTouch}
        onTouchEnd={onTouch}
        onTouchCancel={onTouch}
        class="grow min-w-0"
        viewport="touch-pan-x touch-pan-y focus-visible:outline-none"
        // a row, so the dots stretch to its height
        content="flex"
      >
        <div
          class={[
            "grow flex select-none cursor-grab active:cursor-grabbing",
            // dots
            "bg-radial from-fl-subtle/45 from-[calc(var(--zoom)*0.75px)] to-transparent to-[calc(var(--zoom)*1.25px)]",
          ]}
          style={{
            "--zoom": `${zoom()}`,
            "background-size": `${DOTS * zoom()}px ${DOTS * zoom()}px`,
          }}
          // captured, before any item stops it
          ref={(el) => el.addEventListener("pointerdown", () => (dragged = false), true)}
          onClick={onClick}
          {...handlers}
        >
          <ul
            ref={(el) => ($items = el)}
            role="list"
            aria-label={props.label}
            // its own stacking context, so layers stay under the zoom controls
            class="relative isolate shrink-0 m-auto"
            style={{
              width: `${size().width}px`,
              height: `${size().height}px`,
              // unlike a transform, also resizes what's scrolled
              zoom: `${zoom()}`,
            }}
          >
            <Place value={{ zoom, selected, grab, drop, z, at, height, limit, move }}>
              {props.children}
            </Place>
          </ul>
        </div>
      </ScrollArea>
      <ControlGroup
        label={words.zoom}
        orientation="vertical"
        class="absolute bottom-4 right-4 z-20"
      >
        <Button
          variant="secondary"
          size="small"
          label={words.zoomIn}
          onClick={() => zoomTo(zoom() * ZOOM_STEP)}
        >
          <Icon>
            <AddIcon />
          </Icon>
        </Button>
        <Button
          variant="secondary"
          size="small"
          label={words.zoomOut}
          onClick={() => zoomTo(zoom() / ZOOM_STEP)}
        >
          <Icon>
            <MinusIcon />
          </Icon>
        </Button>
        <Button variant="secondary" size="small" label={words.zoomToFit} onClick={fit}>
          <Icon>
            <FullScreenIcon />
          </Icon>
        </Button>
      </ControlGroup>
    </div>
  );
}

const arrows: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

// dragged around the canvas by any part of it, or moved by the arrow keys while it, or anything
// in it, is focused: a dot at a time, or four with shift
function CanvasLayer(
  props: ParentProps<{
    /** What's on it. */
    children?: JSX.Element;
    /** Its box's `id`, in the Canvas's `boxes`. */
    id: string;
    /** Its look, e.g. a card. */
    class?: Class;
  }>,
) {
  const { zoom, selected, grab, drop, z, at, height, limit, move } = useContext(Place),
    place = () => at(props.id),
    onKeyDown = (event: KeyboardEvent & { currentTarget: HTMLElement }) => {
      const arrow = arrows[event.key],
        target = event.target as HTMLElement;
      // a field's arrows move its caret, and other modifiers are the browser's
      if (!arrow || event.ctrlKey || event.metaKey || event.altKey) return;
      if (target.matches("input, textarea, [contenteditable], [role=combobox], [role=listbox]"))
        return;
      event.preventDefault();
      const step = event.shiftKey ? DOTS * 4 : DOTS,
        $layer = event.currentTarget;
      move(props.id, limit(props.id, { x: arrow.x * step, y: arrow.y * step }));
      // above the rest, as a dropped one is, and kept in view
      drop(props.id);
      requestAnimationFrame(() => $layer.scrollIntoView({ block: "nearest", inline: "nearest" }));
    },
    [by, setBy] = createSignal<Point>(),
    handlers = drag({
      start: () => grab(props.id),
      // positions are before zooming
      move: ({ x, y }) => setBy(limit(props.id, { x: x / zoom(), y: y / zoom() })),
      end: () => {
        const moved = by();
        setBy(undefined);
        drop(props.id);
        if (moved) move(props.id, moved);
      },
    });
  return (
    <li
      data-layer={props.id}
      data-selected={selected(props.id) ? "" : undefined}
      class={[
        "absolute w-max",
        // its focus ring is drawn on what it holds, to follow its corners
        "focus-visible:outline-none focus-visible:*:outline-2 focus-visible:*:outline-offset-2 focus-visible:*:outline-fl-accent",
        by() && "cursor-grabbing",
        props.class,
      ]}
      style={{
        left: `${place().x}px`,
        top: `${place().y}px`,
        // so its middle is where its box's is
        "min-height": height(props.id) === undefined ? undefined : `${height(props.id)}px`,
        "z-index": z(props.id),
        translate: by() ? `${by()!.x}px ${by()!.y}px` : "none",
      }}
      // links would drag as links
      onDragStart={(event) => event.preventDefault()}
      onKeyDown={onKeyDown}
      // reached with tab, if nothing in it can be
      ref={(el) =>
        queueMicrotask(() => {
          if (!el.querySelector("a[href], button, input, select, textarea, [tabindex]"))
            el.tabIndex = 0;
        })
      }
      {...handlers}
    >
      {props.children}
    </li>
  );
}

export { CanvasLayer };
