import { createSignal, For } from "solid-js";

import { dates, parse } from "../calendar";
import { useLocale } from "../locale";
import type { Class } from "../types";
import Calendar from "./Calendar";
import DatePopup from "./DatePopup";
import { type FieldProps } from "./Field";

// a field that opens a Calendar to choose one day
export default function DateField(
  props: FieldProps & {
    value?: string;
    setValue: (value: string | undefined) => void;
    // the first and last days that can be picked, as YYYY-MM-DD
    min?: string;
    max?: string;
    class?: Class;
  },
) {
  const words = useLocale();
  // counts openings, so each draws a new Calendar, at the chosen day's month
  const [opened, setOpened] = createSignal(0);
  let $popover: HTMLElement | undefined;
  return (
    <DatePopup
      {...props}
      text={props.value ? dates(words.lang).label.format(parse(props.value)) : words.anyDate}
      clearLabel={words.clearDate}
      onClear={props.value ? () => props.setValue(undefined) : undefined}
      onToggle={(open) => open && setOpened((n) => n + 1)}
      popover={(el) => ($popover = el)}
    >
      <For each={[opened()]}>
        {() => (
          <Calendar
            value={props.value}
            min={props.min}
            max={props.max}
            setValue={(value) => {
              props.setValue(value);
              $popover?.hidePopover();
            }}
            class="w-full"
          />
        )}
      </For>
    </DatePopup>
  );
}
