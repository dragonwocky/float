import { onSettled, Show } from "solid-js";

import { isShortcut } from "../shortcuts";
import { useStrings } from "../strings";
import type { Class } from "../types";
import Clear from "./Clear";
import Input from "./Input";

// a search landmark, focused by pressing /
export default function Search(props: {
  label: string;
  placeholder?: string;
  class?: Class;
  value?: string;
  setValue?: (value: string) => void;
}) {
  const words = useStrings();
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
      <div class="relative">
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
          // with room for its own clear button, in place of the browser's
          class={[props.class, "pr-9 [&::-webkit-search-cancel-button]:appearance-none"]}
        />
        <Show when={props.value && props.setValue}>
          <Clear
            label={words.clearSearch}
            onClick={() => {
              props.setValue?.("");
              $search?.focus();
            }}
          />
        </Show>
      </div>
    </search>
  );
}
