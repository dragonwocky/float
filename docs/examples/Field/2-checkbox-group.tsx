import { Checkbox, Field, Stack } from "@dragonwocky/sparks";
import { createSignal, For } from "solid-js";

const channels = ["Email", "Push", "SMS"];

// several Checkboxes, named, hinted and checked as one
export default function CheckboxGroup() {
  const [chosen, setChosen] = createSignal(["Email"]),
    toggle = (channel: string, on: boolean) =>
      setChosen((all) => (on ? [...all, channel] : all.filter((one) => one !== channel)));
  return (
    <Field
      group
      label="Notify me by"
      hint="Only about mentions and replies."
      aside={`${chosen().length} of ${channels.length}`}
      error={chosen().length ? undefined : "Pick at least one."}
    >
      {() => (
        <Stack>
          <For each={channels}>
            {(channel) => (
              <Checkbox
                label={channel}
                checked={chosen().includes(channel)}
                setChecked={(on) => toggle(channel, on)}
              />
            )}
          </For>
        </Stack>
      )}
    </Field>
  );
}
