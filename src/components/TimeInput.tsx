import { ClockCircleIcon } from "@solar-icons/solid-v2/bold/clock-circle";
import { createEffect, createMemo, createSignal, For, omit, untrack } from "solid-js";

import { useLocale } from "../locale";
import type { Class } from "../types";
import Button from "./Button";
import { type FieldProps } from "./Field";
import Icon from "./Icon";
import Input from "./Input";
import Menu, { MenuItems, MenuTrigger } from "./Menu";
import ScrollArea from "./ScrollArea";

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3)),
  hhmm = (total: number) =>
    [Math.floor(total / 60), total % 60].map((part) => String(part).padStart(2, "0")).join(":"),
  // 9, 930, 0930, 9:30 and 09:30 are all 09:30
  read = (text: string) => {
    const match = /^(\d{1,2})(?::?(\d{2}))?$/.exec(text.trim());
    if (!match) return;
    const hours = Number(match[1]),
      mins = Number(match[2] ?? 0);
    return hours < 24 && mins < 60 ? hhmm(hours * 60 + mins) : undefined;
  },
  // whole, so it isn't taken while it's typed, e.g. 1 on the way to 17:30
  whole = (text: string) => /^\d{1,2}:\d{2}$|^\d{4}$/.test(text.trim());

// a field for a time of day, in 24 hours whatever the reader's clock, so it reads as values are
// written: typed, or picked from its button's list
export default function TimeInput(
  props: FieldProps & {
    /** The time, as HH:MM, in 24 hours. */
    value?: string;
    /**
     * Called with the time once it's whole and within its limits, or undefined when it's cleared; a
     * time it doesn't take is kept, as an error, until it's changed, or its limits change to take
     * it.
     */
    setValue: (value: string | undefined) => void;
    /** The earliest it takes, as HH:MM; earlier is an error, and isn't set. */
    min?: string;
    /** The latest it takes, as HH:MM; later is an error, and isn't set. */
    max?: string;
    /**
     * Minutes between the times it takes, from `min`, e.g. 15; others are an error, and aren't set.
     * Its list is every step, or every half hour without one.
     */
    step?: number;
    /**
     * Shown while it's empty, e.g. what empty means, as "All day".
     * @default "HH:MM"
     */
    placeholder?: string;
    /** Its name in a submitted form. */
    name?: string;
    /**
     * It can't be empty.
     * @default false
     */
    required?: boolean;
    /**
     * It can't be changed.
     * @default false
     */
    disabled?: boolean;
    /** For width and position. */
    class?: Class;
  },
) {
  const words = useLocale();
  // what's typed, until it's left as a time it takes
  const [draft, setDraft] = createSignal<string>(),
    outside = (time: string) => {
      if (props.min && time < props.min) return words.timeFrom(props.min);
      if (props.max && time > props.max) return words.timeUntil(props.max);
      if (props.step && (minutes(time) - (props.min ? minutes(props.min) : 0)) % props.step)
        return words.timeStep(props.step);
      return undefined;
    },
    // made anew as its limits change, so what's typed is checked again against them
    validate = createMemo(() => {
      void [props.min, props.max, props.step];
      return (text: string) => {
        if (!text.trim()) return;
        const time = read(text);
        return time ? outside(time) : words.timeFormat;
      };
    }),
    // only a time it takes is set; once it's left, a short one is too, written out in full
    take = (text: string, left: boolean) => {
      if (!text.trim()) {
        setDraft();
        return props.setValue(undefined);
      }
      const time = read(text);
      if (!time || outside(time) || (!left && !whole(text))) return;
      // set only if it's changed, as setting it again can undo what's set beside it, e.g. the
      // other end of a range
      if (time !== props.value) props.setValue(time);
      if (left) setDraft();
    },
    // every step, or half hour, from min to max
    times = () => {
      const step = props.step ?? 30,
        last = props.max ? minutes(props.max) : 24 * 60 - 1,
        list: string[] = [];
      for (let at = props.min ? minutes(props.min) : 0; at <= last; at += step) list.push(hhmm(at));
      return list;
    };
  // what's typed is taken once its limits allow it, e.g. an end once its start is earlier
  createEffect(
    () => [props.min, props.max, props.step] as const,
    () => {
      const typed = untrack(draft);
      if (typed) take(typed, true);
    },
  );
  return (
    <Input
      {...omit(props, "value", "setValue", "min", "max", "step", "placeholder")}
      inputmode="numeric"
      autocomplete="off"
      maxlength={5}
      placeholder={props.placeholder ?? "HH:MM"}
      value={draft() ?? props.value ?? ""}
      setValue={(text) => {
        setDraft(text);
        take(text, false);
      }}
      validate={validate()}
      ref={(el) => el.addEventListener("change", () => take(el.value, true))}
      suffix={
        <Menu>
          <MenuTrigger size="small" label={words.chooseTime} disabled={props.disabled}>
            <Icon>
              <ClockCircleIcon />
            </Icon>
          </MenuTrigger>
          <MenuItems label={props.label} class="min-w-0">
            <ScrollArea
              class="max-h-72"
              // the browser's arrow keys stop at a scrolling box, so it moves through its own
              focusgroup="menu nomemory"
              // opens at the chosen time, or the next after it, focused if keys opened it
              ref={(viewport) =>
                queueMicrotask(() =>
                  viewport.closest("[popover]")?.addEventListener("toggle", (event) => {
                    if ((event as ToggleEvent).newState !== "open") return;
                    const items = [...viewport.querySelectorAll("button")],
                      chosen = read(draft() ?? "") ?? props.value,
                      item = (chosen && items.find((el) => el.textContent! >= chosen)) || items[0];
                    if (!item) return;
                    viewport.scrollTop +=
                      item.getBoundingClientRect().top
                      - viewport.getBoundingClientRect().top
                      - (viewport.clientHeight - item.offsetHeight) / 2;
                    if (viewport.contains(document.activeElement)) item.focus();
                  }),
                )
              }
            >
              <For each={times()}>
                {(time) => (
                  <Button
                    onClick={() => {
                      setDraft();
                      props.setValue(time);
                    }}
                  >
                    {time}
                  </Button>
                )}
              </For>
            </ScrollArea>
          </MenuItems>
        </Menu>
      }
    />
  );
}
