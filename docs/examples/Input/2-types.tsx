import { Input, Stack } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function Types() {
  // set as it's picked, so its swatch, and the pipette on it, follow
  const [colour, setColour] = createSignal("#2563eb");
  return (
    <Stack gap="group" class="max-w-sm">
      <Input label="Name" type="text" autocomplete="name" placeholder="Ada Lovelace" />
      <Input label="Email" type="email" autocomplete="email" placeholder="ada@example.com" />
      <Input label="Password" type="password" autocomplete="new-password" />
      <Input label="Phone" type="tel" autocomplete="tel" placeholder="0400 000 000" />
      <Input label="Website" type="url" autocomplete="url" placeholder="https://example.com" />
      <Input label="Seats" type="number" inputmode="numeric" value="5" />
      <Input label="Start date" type="date" />
      <Input label="Daily at" type="time" />
      <Input label="Publish at" type="datetime-local" />
      <Input label="Label colour" type="color" value={colour()} setValue={setColour} />
    </Stack>
  );
}
