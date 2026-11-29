import type { JSX } from "@solidjs/web";
import { isShortcut } from "psyche";
import { onSettled } from "solid-js";

import Input from "./Input";

export default function Search(props: {
  placeholder: string;
  class?: JSX.ElementAttributes<HTMLElement>["class"];
  value?: string;
  setValue?: (value: string) => void;
}) {
  let $search: HTMLInputElement | undefined;
  const onKeydown = (event: KeyboardEvent) => {
    // don't steal a typed "/" from other fields
    if (
      event.target instanceof Element
      && event.target.closest("input, textarea, [contenteditable]")
    ) {
      return;
    }
    if (isShortcut(event, "/")) {
      event.preventDefault();
      $search?.focus();
    }
  };

  onSettled(() => {
    addEventListener("keydown", onKeydown);
    return () => removeEventListener("keydown", onKeydown);
  });

  return (
    <Input
      value={props.value}
      setValue={props.setValue}
      ref={(el) => ($search = el)}
      placeholder={props.placeholder}
      class={props.class}
    />
  );
}
