import { ClockCircleIcon } from "@solar-icons/solid-v2/bold/clock-circle";
import { omit } from "solid-js";

import { useLocale } from "../locale";
import type { Class } from "../types";
import Button from "./Button";
import { type FieldProps } from "./Field";
import Icon from "./Icon";
import Input from "./Input";

// a field for a time of day: typed, a part at a time, in the reader's own 12 or 24 hour clock,
// or picked from the browser's list with its button
export default function Time(
  props: FieldProps & {
    // as HH:MM, in 24 hours
    value?: string;
    setValue: (value: string | undefined) => void;
    // the earliest and latest it takes, as HH:MM
    min?: string;
    max?: string;
    // minutes between the times it takes, e.g. 15
    step?: number;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    class?: Class;
  },
) {
  const words = useLocale();
  let $input: HTMLInputElement | undefined;
  return (
    <Input
      {...omit(props, "value", "setValue", "step", "class")}
      type="time"
      value={props.value ?? ""}
      // empty, as cleared or part typed, is no time
      setValue={(value) => props.setValue(value || undefined)}
      step={props.step === undefined ? undefined : props.step * 60}
      ref={(el) => ($input = el)}
      suffix={
        <Button
          size="small"
          label={words.chooseTime}
          disabled={props.disabled}
          onClick={() => {
            // where there's no list to show, e.g. some browsers', it's typed into instead
            try {
              $input?.showPicker();
            } catch {
              $input?.focus();
            }
          }}
        >
          <Icon>
            <ClockCircleIcon />
          </Icon>
        </Button>
      }
      // its own button, in place of the browser's, which is unlike float's. the part being typed
      // keeps the system's highlight, as chromium doesn't match :focus on it for pages' styles
      class={["[&_input::-webkit-calendar-picker-indicator]:hidden", props.class]}
    />
  );
}
