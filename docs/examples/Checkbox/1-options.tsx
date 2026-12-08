import { Checkbox, Stack } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function Options() {
  const [comments, setComments] = createSignal(true),
    [mentions, setMentions] = createSignal(false);
  return (
    <Stack>
      <Checkbox label="Email me about comments" checked={comments()} setChecked={setComments} />
      <Checkbox label="Email me when I'm mentioned" checked={mentions()} setChecked={setMentions} />
    </Stack>
  );
}
