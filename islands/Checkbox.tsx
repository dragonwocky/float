import Check from "@lucide/solid/icons/check";
import type { JSX } from "@solidjs/web";

// a native checkbox, restyled; the icon only draws the tick
export default function Checkbox(props: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  class?: JSX.ElementAttributes<HTMLElement>["class"];
}) {
  return (
    <span class={["relative inline-flex shrink-0 size-4", props.class]}>
      <input
        type="checkbox"
        aria-label={props.label}
        checked={props.checked}
        onChange={(event) => props.onChange(event.currentTarget.checked)}
        class={[
          "peer appearance-none size-4 rounded-[5px] border border-sp-border bg-sp-raised cursor-pointer",
          "transition hover:border-sp-subtle checked:border-sp-accent/60 checked:bg-sp-accent/25",
        ]}
      />
      <Check
        aria-hidden="true"
        stroke-width={3}
        class="pointer-events-none absolute inset-0 m-auto size-3 text-sp-fg opacity-0 transition peer-checked:opacity-100"
      />
    </span>
  );
}
