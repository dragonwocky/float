import { For } from "solid-js";

import { ariaKeys, press } from "../shortcuts";
import { useStrings } from "../strings";
import type { Class } from "../types";
import Kbd from "./Kbd";

// a shortcut's keys, as a button which runs it, for those without a keyboard, or yet to learn it
export default function Shortcut(props: { keys: string[]; class?: Class }) {
  const words = useStrings();
  return (
    <button
      type="button"
      aria-label={words.press(ariaKeys(props.keys))}
      onClick={() => press(props.keys)}
      class={[
        "inline-flex gap-1 rounded align-middle cursor-pointer hover:[&>kbd]:text-fl-fg",
        props.class,
      ]}
    >
      <For each={props.keys}>{(key) => <Kbd>{key}</Kbd>}</For>
    </button>
  );
}
