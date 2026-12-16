import Eye from "@lucide/solid/icons/eye";
import EyeOff from "@lucide/solid/icons/eye-off";
import { createSignal, Show } from "solid-js";

import { useLocale } from "../locale";
import type { Class } from "../types";
import Button from "./Button";
import Icon from "./Icon";
import Input from "./Input";

// as many dots whatever the value, so its length isn't given away
const MASK = "••••••••";

// a field for a value that's kept out of sight, e.g. an api key: dots until it's revealed with its
// button, or focused to edit it
export default function Secret(props: {
  label: string;
  hideLabel?: boolean;
  placeholder?: string;
  hint?: string;
  error?: string;
  validate?: (value: string) => string | undefined;
  value?: string;
  setValue?: (value: string) => void;
  // shown, e.g. by a button that reveals every one; its own button sets it too
  revealed?: boolean;
  setRevealed?: (revealed: boolean) => void;
  // false leaves out its button, so it's shown only while it's focused, e.g. for a value being
  // added
  revealable?: boolean;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  minlength?: number;
  maxlength?: number;
  class?: Class;
}) {
  const words = useLocale();
  const [own, setOwn] = createSignal(false),
    [focused, setFocused] = createSignal(false),
    revealed = () => props.revealed ?? own(),
    canToggle = () => props.revealed === undefined || !!props.setRevealed,
    // an empty one has nothing to hide, and shows its placeholder
    shown = () => revealed() || focused() || !props.value,
    toggle = () => {
      const next = !revealed();
      setOwn(next);
      props.setRevealed?.(next);
    },
    // its button isn't the field, so focusing it leaves the value hidden
    field = (event: FocusEvent) => event.target instanceof HTMLInputElement;
  // without a setter it's read, not edited: shown as text, kept to a line so revealing it moves
  // nothing around it
  if (!props.setValue)
    return (
      <span class={["flex min-w-0 items-center justify-end gap-2", props.class]}>
        <span
          class={[
            "w-40 shrink-0 truncate text-right font-mono text-xs",
            !revealed() && "text-fl-muted",
          ]}
          title={revealed() && props.value ? props.value : undefined}
        >
          {revealed() ? (props.value ?? "") : MASK}
        </span>
        <Show when={props.revealable !== false && canToggle()}>
          <Button
            size="small"
            label={(revealed() ? words.hide : words.reveal)(props.label)}
            pressed={revealed()}
            onClick={toggle}
          >
            <Icon>
              <Show when={revealed()} fallback={<Eye />}>
                <EyeOff />
              </Show>
            </Icon>
          </Button>
        </Show>
      </span>
    );
  return (
    <div
      class="min-w-0"
      onFocusIn={(event) => field(event) && setFocused(true)}
      onFocusOut={(event) => field(event) && setFocused(false)}
    >
      <Input
        label={props.label}
        hideLabel={props.hideLabel}
        hint={props.hint}
        error={props.error}
        validate={props.validate}
        // hidden, the field holds nothing, so the value isn't in the page to be read or copied;
        // a form gets it from the hidden input below instead
        value={shown() ? props.value : ""}
        setValue={props.setValue}
        placeholder={shown() ? props.placeholder : MASK}
        required={props.required && shown()}
        disabled={props.disabled}
        minlength={props.minlength}
        maxlength={props.maxlength}
        autocomplete="off"
        spellcheck={false}
        suffix={
          props.revealable === false || !canToggle() ? undefined : (
            <Button
              size="small"
              label={(revealed() ? words.hide : words.reveal)(props.label)}
              pressed={revealed()}
              onClick={toggle}
            >
              <Icon>
                <Show when={revealed()} fallback={<Eye />}>
                  <EyeOff />
                </Show>
              </Icon>
            </Button>
          )
        }
        class={[
          "font-mono",
          // on the box around it and its button, or on the field itself without one
          shown()
            ? "placeholder-shown:font-sans [&_input:placeholder-shown]:font-sans"
            : "placeholder:text-fl-muted [&_input::placeholder]:text-fl-muted",
          props.class,
        ]}
      />
      <Show when={props.name}>
        <input type="hidden" name={props.name} value={props.value ?? ""} />
      </Show>
    </div>
  );
}
