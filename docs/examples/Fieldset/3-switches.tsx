import { Fieldset, Stack, Switch } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// settings that take effect at once, under one name
export default function Switches() {
  const [comments, setComments] = createSignal(true),
    [deploys, setDeploys] = createSignal(false),
    [billing, setBilling] = createSignal(true);
  return (
    <Fieldset label="Email me about" hint="Sent to the address on your account." class="max-w-md">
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
    </Fieldset>
  );
}
