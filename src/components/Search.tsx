import { onSettled, Show } from "solid-js";

import { useLocale } from "../locale";
import { isShortcut } from "../shortcuts";
import type { Class } from "../types";
import Clear from "./Clear";
import Input from "./Input";

// a search landmark, focused by pressing /
export default function Search(props: {
  /** What's searched, e.g. "Search projects", read by screen readers. */
  label: string;
  /** Shown when it's empty. */
  placeholder?: string;
  /** On the `<input>`. */
  class?: Class;
  /** What's typed. */
  value?: string;
  /** Called as it's typed into, to filter as you go. */
  setValue?: (value: string) => void;
}) {
  const words = useLocale();
  let $search: HTMLInputElement | undefined;
  const onKeydown = (event: KeyboardEvent) => {
    // don't steal a typed "/" from other fields
    const typing =
      event.target instanceof Element
      && event.target.closest(
        "input, textarea, [contenteditable], [role=combobox], [role=listbox]",
      );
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
