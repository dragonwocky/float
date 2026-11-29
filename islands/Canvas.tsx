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

import { spread, type Box, type Point } from "../spread";

// between boxes, and around them all
const GAP = 64,
  EDGE = 40;

const Place = createContext<{
  at: (id: string) => Point;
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
    label: string;
    // the size of each item shown
    boxes: Box[];
    // where items have been dragged to
    moved: Record<string, Point>;
    setMoved: (moved: Record<string, Point>) => void;
  }>,
) {
  let $canvas: HTMLDivElement | undefined,
    from = { left: 0, top: 0 };
  // placed again when what's shown changes, but not when one's dragged
  const placed = createMemo(() =>
      spread(
        props.boxes,
        untrack(() => props.moved),
        GAP,
      ),
    ),
    position = (id: string) => props.moved[id] ?? placed()[id],
    // around those shown, so they start at the canvas's corner
    bounds = createMemo(() => {
      const all = props.boxes.map((box) => ({ ...box, ...position(box.id) })),
        left = Math.min(...all.map(({ x }) => x)),
        top = Math.min(...all.map(({ y }) => y));
      return {
        left,
        top,
        width: Math.max(0, ...all.map((box) => box.x + box.width - left)),
        height: Math.max(0, ...all.map((box) => box.y + box.height - top)),
      };
    }),
    at = (id: string) => {
      const { x, y } = position(id) ?? { x: 0, y: 0 };
      return { x: EDGE + x - bounds().left, y: y - bounds().top };
    },
    move = (id: string, by: Point) => {
      if (!$canvas) return;
      const { x, y } = position(id),
        { left, top } = bounds(),
        { scrollLeft, scrollTop } = $canvas;
      props.setMoved({ ...props.moved, [id]: { x: x + by.x, y: y + by.y } });
      flush();
      // the corner may have moved: scroll to keep everything where it was
      $canvas.scrollTo(scrollLeft + left - bounds().left, scrollTop + top - bounds().top);
    },
    // once, as it keeps track of the press
    handlers = drag({
      start: () => {
        from = { left: $canvas!.scrollLeft, top: $canvas!.scrollTop };
      },
      move: ({ x, y }) => $canvas?.scrollTo(from.left - x, from.top - y),
    });
  // starts at the biggest, as the corner may be empty
  createEffect(
    () => {
      placed();
      const [first] = props.boxes.toSorted((a, b) => b.width * b.height - a.width * a.height);
      return first && untrack(() => ({ ...first, ...at(first.id) }));
    },
    (first) => {
      if (!first || !$canvas) return;
      const { clientWidth, clientHeight } = $canvas;
      $canvas.scrollTo(
        first.x - Math.max(EDGE, (clientWidth - first.width) / 2),
        first.y + (first.height - clientHeight) / 2,
      );
    },
  );
  return (
    <div
      ref={(el) => ($canvas = el)}
      class="grow min-h-0 overflow-auto overscroll-contain scrollbar-thin"
    >
      {/* not on the scroller, so its scrollbars still work */}
      <div
        class="w-max min-w-full min-h-full select-none cursor-grab active:cursor-grabbing"
        {...handlers}
      >
        <ul
          role="list"
          aria-label={props.label}
          class="relative"
          style={{
            width: `${bounds().width + 2 * EDGE}px`,
            height: `${bounds().height + EDGE}px`,
          }}
        >
          <Place value={{ at, move }}>{props.children}</Place>
        </ul>
      </div>
    </div>
  );
}

// dragged around the canvas by any part of it
function CanvasItem(
  props: ParentProps<{ id: string; class?: JSX.ElementAttributes<HTMLElement>["class"] }>,
) {
  const { at, move } = useContext(Place),
    place = () => at(props.id),
    [by, setBy] = createSignal<Point>(),
    handlers = drag({
      move: setBy,
      end: () => {
        const moved = by();
        setBy(undefined);
        if (moved) move(props.id, moved);
      },
    });
  return (
    <li
      class={["absolute w-max", by() && "z-10 cursor-grabbing", props.class]}
      style={{
        left: `${place().x}px`,
        top: `${place().y}px`,
        translate: by() ? `${by()!.x}px ${by()!.y}px` : "none",
      }}
      // links would drag as links
      onDragStart={(event) => event.preventDefault()}
      {...handlers}
    >
      {props.children}
    </li>
  );
}

export { CanvasItem };
