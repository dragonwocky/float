import { Field, Stack, Switch } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

// settings that take effect at once, under one label
export default function SwitchGroup() {
  const [comments, setComments] = createSignal(true),
    [deploys, setDeploys] = createSignal(false),
    [billing, setBilling] = createSignal(true);
  return (
    <Field group label="Email me about" hint="Sent to the address on your account.">
      {() => (
        <Stack>
          <Switch label="Comments" checked={comments()} setChecked={setComments} />
          <Switch label="Failed deploys" checked={deploys()} setChecked={setDeploys} />
          <Switch
            label="Invoices"
            hint="Owners always get these."
            checked={billing()}
            setChecked={setBilling}
            disabled
          />
        </Stack>
      )}
    </Field>
  );
}
