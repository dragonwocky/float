import type { Class } from "../types";

// a setting that's on or off and takes effect at once; drawn by sparks, as only some
// browsers draw a native switch
export default function Switch(props: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  name?: string;
  class?: Class;
}) {
  return (
    <label
      data-untrimmed
      class={["inline-flex items-start gap-2 text-sm cursor-pointer", props.class]}
    >
      <span class="flex items-center h-lh">
        <input
          type="checkbox"
          // @ts-expect-error -- the switch attribute isn't typed yet
          switch
          role="switch"
          data-bone
          name={props.name}
          checked={props.checked}
          onChange={(event) => props.onChange(event.currentTarget.checked)}
          class={[
            "relative shrink-0 w-7 h-4 m-0 rounded-full appearance-none cursor-pointer",
            "bg-sp-subtle checked:bg-sp-accent forced-colors:appearance-auto",
            "before:absolute before:top-0.5 before:left-0.5 before:size-3 before:rounded-full before:bg-white",
            "checked:before:translate-x-3 motion-safe:before:transition-transform",
          ]}
        />
      </span>
      <span data-bone="text">{props.label}</span>
    </label>
  );
}
