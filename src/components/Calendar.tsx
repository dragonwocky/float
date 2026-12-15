import ChevronLeft from "@lucide/solid/icons/chevron-left";
import ChevronRight from "@lucide/solid/icons/chevron-right";
import { createMemo, createSignal, For } from "solid-js";

import {
  fullDate,
  iso,
  monthDays,
  monthLabel,
  monthStart,
  parse,
  today,
  weekdays,
} from "../calendar";
import { neutralFill } from "../styles";
import type { Class } from "../types";
import Button from "./Button";
import Icon from "./Icon";
import Stack from "./Stack";

// a month's days, to pick one from, or a range, by setFrom and setTo: the first day pressed, then
// the last
export default function Calendar(props: {
  label?: string;
  value?: string;
  setValue?: (value: string) => void;
  from?: string;
  to?: string;
  setFrom?: (from: string | undefined) => void;
  setTo?: (to: string | undefined) => void;
  class?: Class;
}) {
  const ranged = () => !!props.setFrom,
    start = props.from ?? props.value,
    [month, setMonth] = createSignal(monthStart(start ? parse(start) : new Date())),
    [hovered, setHovered] = createSignal<string>(),
    days = createMemo(() => monthDays(month())),
    shift = (by: number) => setMonth(new Date(month().getFullYear(), month().getMonth() + by, 1)),
    selected = (date: Date) =>
      ranged() ? iso(date) === props.from || iso(date) === props.to : iso(date) === props.value,
    // the end the pointer would pick, before it's pressed
    preview = (date: Date) => ranged() && !!props.from && !props.to && iso(date) === hovered(),
    // between the ends, including the one the pointer is over until the range is complete
    between = (date: Date) => {
      const day = iso(date),
        from = props.from,
        to = props.to ?? (from && hovered());
      if (!ranged() || !from || !to) return false;
      const [first, last] = from <= to ? [from, to] : [to, from];
      return day > first && day < last;
    },
    // all of the range, its ends included
    within = (date?: Date) => !!date && (selected(date) || between(date) || preview(date)),
    // rounded only where the range starts and ends, so its days read as one band
    edges = (at: number) => {
      const left = at % 7 === 0 || !within(days()[at - 1]),
        right = at % 7 === 6 || !within(days()[at + 1]);
      return left && right
        ? "rounded-md"
        : left
          ? "rounded-l-md rounded-r-none"
          : right
            ? "rounded-r-md rounded-l-none"
            : "rounded-none";
    },
    pick = (date: Date) => {
      const day = iso(date);
      if (!ranged()) return props.setValue?.(day);
      // a new range from the first day; the second completes it
      if (!props.from || props.to) {
        props.setFrom!(day);
        props.setTo?.(undefined);
      } else if (day < props.from) {
        props.setFrom!(day);
        props.setTo?.(props.from);
      } else props.setTo?.(day);
    };
  return (
    <div
      role="group"
      aria-label={props.label}
      onPointerLeave={() => setHovered()}
      class={["w-64 max-w-full", props.class]}
    >
      <Stack gap="group">
        <Stack direction="horizontal" justify="between" align="center">
          <span class="text-sm font-medium">{monthLabel.format(month())}</span>
          <Stack direction="horizontal" gap="related" align="center">
            <Button size="sm" label="Previous month" onClick={() => shift(-1)}>
              <Icon>
                <ChevronLeft />
              </Icon>
            </Button>
            <Button size="sm" label="Next month" onClick={() => shift(1)}>
              <Icon>
                <ChevronRight />
              </Icon>
            </Button>
          </Stack>
        </Stack>
        <Stack gap="default">
          <div class="grid grid-cols-7 text-xs text-fl-muted text-center">
            <For each={weekdays}>{(name) => <span aria-hidden="true">{name}</span>}</For>
          </div>
          <div class="grid grid-cols-7 gap-y-1">
            <For each={days()}>
              {(date, at) =>
                date ? (
                  <button
                    type="button"
                    aria-label={fullDate.format(date)}
                    aria-pressed={selected(date) ? "true" : "false"}
                    aria-current={iso(date) === today ? "date" : undefined}
                    onPointerEnter={() => setHovered(iso(date))}
                    onFocus={() => setHovered(iso(date))}
                    onClick={() => pick(date)}
                    class={[
                      "flex items-center justify-center aspect-square text-sm tabular-nums cursor-pointer",
                      "focus-visible:-outline-offset-2",
                      selected(date) || preview(date)
                        ? ["bg-fl-accent text-fl-on-accent font-medium", edges(at())]
                        : between(date)
                          ? ["bg-fl-tint text-fl-on-tint hover:bg-fl-tint-hover", edges(at())]
                          : // today is filled as a secondary Button
                            ["rounded-md", iso(date) === today ? neutralFill : "hover:bg-fl-hover"],
                    ]}
                  >
                    {date.getDate()}
                  </button>
                ) : (
                  <span />
                )
              }
            </For>
          </div>
        </Stack>
      </Stack>
    </div>
  );
}
