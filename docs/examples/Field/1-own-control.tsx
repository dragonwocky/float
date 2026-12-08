import { Field } from "@dragonwocky/sparks";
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
            "flex items-center gap-1 h-8 px-3 rounded-md border border-sp-border bg-sp-raised dark:bg-transparent text-sm/5",
            "has-focus-visible:outline-2 has-focus-visible:-outline-offset-1 outline-sp-accent",
            "has-aria-invalid:ring-1 has-aria-invalid:ring-sp-danger",
          ]}
        >
          <span aria-hidden="true" class="text-sp-muted">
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
