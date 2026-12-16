import { createSignal, For } from "solid-js";

import { dates, parse } from "../calendar";
import { useLocale } from "../locale";
import type { Class } from "../types";
import Calendar from "./Calendar";
import DatePopup from "./DatePopup";
import { type FieldProps } from "./Field";

// a field that opens a Calendar to choose a range: the first day, then the last
export default function DateRange(
  props: FieldProps & {
    from?: string;
    to?: string;
    // both are given, so the range is kept by the caller
    setFrom: (from: string | undefined) => void;
    setTo: (to: string | undefined) => void;
    // the first and last days that can be picked, as YYYY-MM-DD
    min?: string;
    max?: string;
    class?: Class;
  },
) {
  const words = useLocale();
  // counts openings, so each draws a new Calendar, at the range's month
  const [opened, setOpened] = createSignal(0),
    has = () => !!(props.from || props.to),
    clear = () => {
      props.setFrom(undefined);
      props.setTo(undefined);
    },
    range = () => {
      const { from, to } = props;
      if (!from && !to) return words.anyDate;
      if (from && !to) return dates(words.lang).label.format(parse(from));
      if (!from && to) return dates(words.lang).label.format(parse(to));
      if (from === to) return dates(words.lang).label.format(parse(from!));
      return `${dates(words.lang).label.format(parse(from!))} – ${dates(words.lang).label.format(parse(to!))}`;
    };
  let $popover: HTMLElement | undefined;
  return (
    <DatePopup
      {...props}
      text={range()}
      clearLabel={words.clearDates}
      onClear={has() ? clear : undefined}
      onToggle={(open) => {
        // a start without an end isn't a range: closing before the end is picked clears it
        if (!open && props.from && !props.to) clear();
        if (open) setOpened((n) => n + 1);
      }}
      popover={(el) => ($popover = el)}
    >
      <For each={[opened()]}>
        {() => (
          <Calendar
            from={props.from}
            min={props.min}
            max={props.max}
            to={props.to}
            setFrom={props.setFrom}
            setTo={(to) => {
              props.setTo(to);
              // the second day completes it
              if (to) $popover?.hidePopover();
            }}
            class="w-full"
          />
        )}
      </For>
    </DatePopup>
  );
}
