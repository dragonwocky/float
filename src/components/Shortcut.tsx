import { useLocale } from "../locale";
import { ariaKeys, press } from "../shortcuts";
import type { Class } from "../types";
import { KbdGroup } from "./Kbd";

// a shortcut's keys, as a button which runs it, for those without a keyboard, or yet to learn it
export default function Shortcut(props: {
  /** As shown, e.g. `[mod, "K"]`. */
  keys: string[];
  /** For position. */
  class?: Class;
}) {
  const words = useLocale();
  return (
    <button
      type="button"
      aria-label={words.press(ariaKeys(props.keys))}
      onClick={() => press(props.keys)}
      class={[
        "inline-flex rounded align-middle cursor-pointer hover:[&_kbd]:text-fl-fg",
        props.class,
      ]}
    >
      <KbdGroup keys={props.keys} />
    </button>
  );
}
