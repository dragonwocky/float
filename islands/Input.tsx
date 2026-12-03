import { type JSX } from "@solidjs/web";
import { createUniqueId, Show } from "solid-js";

import type { Class } from "../types";
import Label from "./Label";

const inputClass = (error?: string) => [
  "w-full rounded-md text-current placeholder:text-sp-subtle",
  // the outline covers the border, rather than going around it
  "border focus-visible:-outline-offset-1",
  "bg-sp-raised dark:bg-transparent border-sp-border",
  error && "ring-1 ring-sp-danger outline-sp-danger",
];

export default function Input(props: {
  placeholder: string;
  class?: Class;
  label?: string;
  error?: string;
  value?: string;
  setValue?: (value: string) => void;
  ref?: JSX.Ref<HTMLInputElement>;
}) {
  const id = createUniqueId();
  return (
    <div>
      <Show when={props.label}>
        <Label for={id}>{props.label}</Label>
      </Show>
      <input
        id={id}
        data-bone
        value={props.value}
        ref={props.ref}
        onInput={(e) => props.setValue?.(e.currentTarget.value || "")}
        placeholder={props.placeholder}
        class={[inputClass(props.error), "px-3 py-1.25 text-sm/5", props.class]}
      />
      <Show when={props.error}>
        <p class={["mt-2 text-xs text-sp-danger", props.class]}>{props.error}</p>
      </Show>
    </div>
  );
}

export { inputClass };
