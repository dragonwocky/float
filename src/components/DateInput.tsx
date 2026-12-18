import { createSignal, For, Show } from "solid-js";

import { at, dates, dayOf, parse, timeOf } from "../calendar";
import { useLocale } from "../locale";
import type { Class } from "../types";
import Calendar from "./Calendar";
import DatePopup from "./DatePopup";
import { type FieldProps } from "./Field";
import TimeInput from "./TimeInput";

// a field that opens a Calendar to choose one day, and with time, a time on it
export default function DateInput(
  props: FieldProps & {
    /**
     * The day, as YYYY-MM-DD, or the day and time, as YYYY-MM-DDTHH:MM, once a time's chosen with
     * `time`.
     */
    value?: string;
    /** Called with the day picked, or undefined when cleared. */
    setValue: (value: string | undefined) => void;
    /**
     * A TimeInput under the Calendar, to choose a time on the day too; left empty, it's all day,
     * and the value is the day alone.
     * @default false
     */
    time?: boolean;
    /** The first day that can be picked, as YYYY-MM-DD; days before it are disabled. */
    min?: string;
    /** The last day that can be picked, as YYYY-MM-DD; days after it are disabled. */
    max?: string;
    /** For position. */
    class?: Class;
  },
) {
  const words = useLocale();
  // counts openings, so each draws a new Calendar, at the chosen day's month
  const [opened, setOpened] = createSignal(0),
    text = () => {
      if (!props.value) return words.anyDate;
      const format = dates(words.lang);
      return (timeOf(props.value) ? format.dateTime : format.label).format(parse(props.value));
    };
  let $popover: HTMLElement | undefined;
  return (
    <DatePopup
      {...props}
      text={text()}
      clearLabel={words.clearDate}
      onClear={props.value ? () => props.setValue(undefined) : undefined}
      onToggle={(open) => open && setOpened((n) => n + 1)}
      popover={(el) => ($popover = el)}
    >
      {/* drawn anew each opening, so nothing half typed is kept */}
      <For each={[opened()]}>
        {() => (
          <>
            <Calendar
              value={dayOf(props.value)}
              min={props.min}
              max={props.max}
              setValue={(day) => {
                props.setValue(at(day, timeOf(props.value)));
                // left open to choose a time
                if (!props.time) $popover?.hidePopover();
              }}
              class="w-full"
            />
            <Show when={props.time}>
              <div class="mt-6">
                <TimeInput
                  label={words.time}
                  placeholder={words.allDay}
                  value={timeOf(props.value)}
                  setValue={(time) => props.setValue(at(dayOf(props.value), time))}
                  disabled={!props.value}
                />
              </div>
            </Show>
          </>
        )}
      </For>
    </DatePopup>
  );
}
