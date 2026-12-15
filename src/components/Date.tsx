import { createSignal, For } from "solid-js";

import { label, parse } from "../calendar";
import type { Class } from "../types";
import Calendar from "./Calendar";
import DatePopup from "./DatePopup";

// a field that opens a Calendar to choose one day
export default function DateField(props: {
  label: string;
  value?: string;
  setValue: (value: string | undefined) => void;
  class?: Class;
}) {
  // counts openings, so each draws a new Calendar, at the chosen day's month
  const [opened, setOpened] = createSignal(0);
  let $popover: HTMLDivElement | undefined;
  return (
    <DatePopup
      label={props.label}
      class={props.class}
      text={props.value ? label.format(parse(props.value)) : "Any date"}
      clearLabel="Clear date"
      onClear={props.value ? () => props.setValue(undefined) : undefined}
      onToggle={(open) => open && setOpened((n) => n + 1)}
      popover={(el) => ($popover = el)}
    >
      <For each={[opened()]}>
        {() => (
          <Calendar
            value={props.value}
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
