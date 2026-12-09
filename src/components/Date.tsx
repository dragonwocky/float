import { createSignal } from "solid-js";

import { fullDate, iso, label, monthStart, parse, today } from "../calendar";
import type { Class } from "../types";
import Calendar from "./Calendar";
import DatePopup from "./DatePopup";

// a field that opens a calendar to choose one day
export default function DateField(props: {
  label: string;
  value?: string;
  setValue: (value: string | undefined) => void;
  class?: Class;
}) {
  const [month, setMonth] = createSignal(monthStart(props.value ? parse(props.value) : new Date())),
    has = () => !!props.value,
    clear = () => props.setValue(undefined),
    pick = (date: Date) => {
      props.setValue(iso(date));
      $popover?.hidePopover();
    };
  let $popover: HTMLDivElement | undefined;
  return (
    <>
      <DatePopup
        label={props.label}
        class={props.class}
        text={props.value ? label.format(parse(props.value)) : "Any date"}
        clearLabel="Clear date"
        onClear={has() ? clear : undefined}
        onToggle={(open) =>
          open && setMonth(monthStart(props.value ? parse(props.value) : new Date()))
        }
        popover={(el) => ($popover = el)}
      >
        <Calendar month={month()} setMonth={setMonth}>
          {(date) => (
            <button
              type="button"
              aria-label={fullDate.format(date)}
              aria-pressed={iso(date) === props.value ? "true" : "false"}
              aria-current={iso(date) === today ? "date" : undefined}
              onClick={() => pick(date)}
              class={[
                "flex items-center justify-center aspect-square rounded-md text-sm tabular-nums cursor-pointer",
                "focus-visible:-outline-offset-2",
                iso(date) === props.value
                  ? "bg-fl-accent text-fl-on font-medium"
                  : ["hover:bg-fl-hover", iso(date) === today && "ring-1 ring-fl-accent"],
              ]}
            >
              {date.getDate()}
            </button>
          )}
        </Calendar>
      </DatePopup>
    </>
  );
}
