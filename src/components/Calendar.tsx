import ChevronLeft from "@lucide/solid/icons/chevron-left";
import ChevronRight from "@lucide/solid/icons/chevron-right";
import type { JSX } from "@solidjs/web";
import { createMemo, For } from "solid-js";

import { monthDays, monthLabel, weekdays } from "../calendar";
import Action from "./Action";
import Icon from "./Icon";
import Stack from "./Stack";

// a month's days, under its name and the arrows between months; each day is drawn by the caller
export default function Calendar(props: {
  month: Date;
  setMonth: (month: Date) => void;
  children: (date: Date, at: number) => JSX.Element;
}) {
  const days = createMemo(() => monthDays(props.month));
  const shift = (by: number) =>
    props.setMonth(new Date(props.month.getFullYear(), props.month.getMonth() + by, 1));
  return (
    <Stack gap="group">
      <Stack direction="horizontal" justify="between" align="center">
        <span class="text-sm font-medium">{monthLabel.format(props.month)}</span>
        <Stack direction="horizontal" gap="related" align="center">
          <Action label="Previous month" onClick={() => shift(-1)}>
            <Icon>
              <ChevronLeft />
            </Icon>
          </Action>
          <Action label="Next month" onClick={() => shift(1)}>
            <Icon>
              <ChevronRight />
            </Icon>
          </Action>
        </Stack>
      </Stack>
      <Stack gap="default">
        <div class="grid grid-cols-7 text-xs text-fl-muted text-center">
          <For each={weekdays}>{(name) => <span aria-hidden="true">{name}</span>}</For>
        </div>
        <div class="grid grid-cols-7 gap-y-1">
          <For each={days()}>{(date, at) => (date ? props.children(date, at()) : <span />)}</For>
        </div>
      </Stack>
    </Stack>
  );
}
