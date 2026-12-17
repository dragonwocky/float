import { Field } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a control of your own, a price with its currency in the box: spreading control onto the
// input ties it to the label, hint and error
export default function OwnControl() {
  const [price, setPrice] = createSignal("12.50");
  return (
    <Field
      label="Price"
      hint="Charged each month, in Australian dollars."
      error={
        /^\d+(\.\d{1,2})?$/.test(price()) ? undefined : "Use a number, with up to 2 decimal places."
      }
      class="max-w-xs"
    >
      {(control) => (
        <div
          class={[
            // drawn as float's own fields are: filled, edged only when invalid
            "flex items-center gap-2 h-10 px-[calc(var(--fl-inset)-1px)] rounded-md border border-transparent bg-fl-fg/8 hover:bg-fl-fg/12 text-sm/5 cursor-text",
            "has-focus-visible:outline-2 has-focus-visible:-outline-offset-1 outline-fl-accent",
            "has-aria-invalid:border-fl-danger has-aria-invalid:outline-fl-danger",
          ]}
        >
          <span aria-hidden="true" class="text-fl-muted">
            $
          </span>
          <input
            {...control}
            inputmode="decimal"
            value={price()}
            onInput={(event) => setPrice(event.currentTarget.value)}
            class="grow min-w-0 bg-transparent outline-none"
          />
        </div>
      )}
    </Field>
  );
}
