import { GripHorizontalIcon } from "@solar-icons/solid-v2/bold/grip-horizontal";
import { GripVerticalIcon } from "@solar-icons/solid-v2/bold/grip-vertical";
import type { JSX } from "@solidjs/web";
import { createSignal, createUniqueId, For } from "solid-js";

import type { Class } from "./types";

// shared by TableEditor and ListEditor: rows moved by hand, and a last row that's a form of its own

// which way a row moves with an arrow key, and a column
const steps: Record<string, number> = { ArrowUp: -1, ArrowDown: 1 },
  stepsAcross: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

// every drag handle's look, wherever things are moved by hand: its grip, across for columns
const gripClass =
  "flex shrink-0 items-center justify-center rounded-md text-fl-subtle hover:text-fl-fg cursor-grab active:cursor-grabbing disabled:invisible";
const Grip = (props: { axis?: "x" | "y" }) =>
  props.axis === "x" ? (
    <GripHorizontalIcon aria-hidden="true" class="size-4" />
  ) : (
    <GripVerticalIcon aria-hidden="true" class="size-4" />
  );

// the line between two list rows that a dragged one would be dropped on
const lineAbove =
    "before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-fl-accent before:z-1",
  lineBelow =
    "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-fl-accent after:z-1";

// things moved by hand, in a line: dragged by a handle, the browser's picture of them following the
// pointer, or moved with arrow keys. shared by TableEditor's and ListEditor's rows and a RichEditor
// table's rows and columns. an item's index is where it's shown, as they're moved only in their own
// order
function createReorder(options: {
  count: () => number;
  // sets them in their new order
  move: (from: number, to: number) => void;
  // each one's element, in order, to find where one's dragged to and focus it once moved
  items: () => Element[];
  // across for columns
  axis?: "x" | "y";
  // the first place one can go, e.g. under a table's heading row
  first?: number;
}) {
  // the one being dragged, and the gap it'd be dropped in, from 0, before the first
  const [dragging, setDragging] = createSignal<number>(),
    [gap, setGap] = createSignal<number>();
  // the one being dragged, from the start, before it's dimmed
  let dragged: number | undefined;
  const across = options.axis === "x",
    first = options.first ?? 0;

  // focus follows it, to what had it, e.g. its handle, or the same field
  const step = (
      from: number,
      to: number,
      focus?: (item: Element) => HTMLElement | null | undefined,
    ) => {
      if (to < first || to >= options.count() || to === from) return;
      options.move(from, to);
      if (focus)
        requestAnimationFrame(() => {
          const $item = options.items()[to];
          if ($item) focus($item)?.focus();
        });
    },
    // the gap a dragged one is over; either side of itself is where it already is, marked too,
    // and dropped there it stays
    over = (event: DragEvent) => {
      const items = options.items(),
        at = items.findIndex((item) => {
          const { top, bottom, left, right } = item.getBoundingClientRect();
          return across ? event.clientX < (left + right) / 2 : event.clientY < (top + bottom) / 2;
        });
      return Math.max(first, at === -1 ? items.length : at);
    },
    accept = (event: DragEvent) => {
      // not what's dragged in from elsewhere, e.g. files
      if (dragged === undefined) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
      setGap(over(event));
    },
    // what's shown under the pointer is image, or else the element dragged
    start = (event: DragEvent, from: number, image?: Element) => {
      event.dataTransfer?.setData("text/plain", "");
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "move";
        if (image) {
          const box = image.getBoundingClientRect();
          event.dataTransfer.setDragImage(image, event.clientX - box.left, event.clientY - box.top);
        }
      }
      // dimmed once the browser has its picture of it, to follow the pointer
      dragged = from;
      requestAnimationFrame(() => setDragging(from));
    },
    end = () => {
      dragged = undefined;
      setDragging(undefined);
      setGap(undefined);
    },
    // its row is dragged only once its handle is pressed, so text in it can be selected
    grip = (on: boolean) => (event: { currentTarget: HTMLElement }) => {
      const $row = event.currentTarget.closest("li");
      if ($row) $row.draggable = on;
    };

  return {
    dragging,
    gap,
    // whether one of its own is being dragged
    active: () => dragged !== undefined,
    // dragged away from where it can go
    away: () => setGap(undefined),
    step,
    start,
    end,
    // on what holds them; every part accepts, so the cursor doesn't flash to no-drop
    area: {
      onDragEnter: accept,
      onDragOver: accept,
      onDragLeave: (event: DragEvent & { currentTarget: HTMLElement }) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setGap(undefined);
      },
      onDrop: (event: DragEvent) => {
        const from = dragged,
          to = gap();
        if (from === undefined) return;
        event.preventDefault();
        if (to !== undefined) step(from, to > from ? to - 1 : to);
      },
    },
    // on each row's <li>
    row: (at: () => number) => ({
      onDragStart: (event: DragEvent & { currentTarget: HTMLElement }) => {
        if (event.currentTarget.draggable) start(event, at());
      },
      onDragEnd: (event: DragEvent & { currentTarget: HTMLElement }) => {
        event.currentTarget.draggable = false;
        end();
      },
    }),
    // a row's marks as it's dragged: dimmed, and the line where it'd be dropped
    marks: (at: number) => [
      dragging() === at && "opacity-60",
      gap() === at && lineAbove,
      gap() === options.count() && at === options.count() - 1 && lineBelow,
    ],
    // pressed and dragged, or moved with its arrow keys
    Handle: (props: { at: () => number; label: string; disabled?: boolean; class?: Class }) => (
      <button
        type="button"
        data-own
        data-handle
        disabled={props.disabled}
        aria-label={props.label}
        aria-keyshortcuts="ArrowUp ArrowDown"
        onPointerDown={grip(true)}
        // pressed and let go without dragging
        onPointerUp={grip(false)}
        onKeyDown={(event) => {
          const by = steps[event.key];
          if (!by) return;
          event.preventDefault();
          step(props.at(), props.at() + by, ($item) =>
            $item.querySelector<HTMLElement>("[data-handle]"),
          );
        }}
        class={[gripClass, "h-10 w-6", props.class]}
      >
        <Grip />
      </button>
    ),
  };
}

// the fields and buttons of a list's last row, a form of their own: they don't submit the form
// around the list, or stop it, and enter or a submit button among them calls submit, once the
// browser's checks of them pass. tie goes on the row, form in it, and fields around its fields,
// drawn afresh once it's submitted, which clears their errors, with focus back in the first
function createInlineForm(submit: () => (() => void) | undefined) {
  const id = createUniqueId(),
    [round, setRound] = createSignal(0);
  let $row: HTMLElement | undefined;
  return {
    fields: (fields: () => JSX.Element) => <For each={[round()]}>{() => fields()}</For>,
    // empty, and tied to by id, as a form can't hold another; hidden, so it's no grid's cell
    form: (
      <form
        id={id}
        hidden
        onSubmit={(event) => {
          event.preventDefault();
          // not the form the list is in
          event.stopPropagation();
          const focused = !!$row?.contains(document.activeElement);
          submit()?.();
          setRound((n) => n + 1);
          if (focused)
            requestAnimationFrame(() =>
              $row?.querySelector<HTMLElement>("input, textarea, [role=combobox]")?.focus(),
            );
        }}
      />
    ),
    tie: (el: HTMLElement) => {
      $row = el;
      // as its fields are drawn, which in async content can be after it is
      const tie = () => {
        for (const field of el.querySelectorAll("input, textarea, button"))
          if (field.getAttribute("form") !== id) field.setAttribute("form", id);
      };
      queueMicrotask(tie);
      new MutationObserver(tie).observe(el, { childList: true, subtree: true });
    },
  };
}

export { createInlineForm, createReorder, Grip, gripClass, steps, stepsAcross };
