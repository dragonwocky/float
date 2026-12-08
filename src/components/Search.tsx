import { onSettled } from "solid-js";

import { isShortcut } from "../shortcuts";
import type { Class } from "../types";
import Input from "./Input";

// a search landmark, focused by pressing /
export default function Search(props: {
  label: string;
  placeholder?: string;
  class?: Class;
  value?: string;
  setValue?: (value: string) => void;
}) {
  let $search: HTMLInputElement | undefined;
  const onKeydown = (event: KeyboardEvent) => {
    // don't steal a typed "/" from other fields
    const typing =
      event.target instanceof Element
      && event.target.closest("input, textarea, select, [contenteditable]");
    if (typing || !isShortcut(event, "/")) return;
    event.preventDefault();
    $search?.focus();
  };

  onSettled(() => {
    addEventListener("keydown", onKeydown);
    return () => removeEventListener("keydown", onKeydown);
  });

  return (
    <search>
      <Input
        type="search"
        label={props.label}
        hideLabel
        spellcheck={false}
        autocomplete="off"
        value={props.value}
        setValue={props.setValue}
        ref={(el) => {
          $search = el;
          el.setAttribute("aria-keyshortcuts", "/");
        }}
        placeholder={props.placeholder}
        class={props.class}
      />
    </search>
  );
}
