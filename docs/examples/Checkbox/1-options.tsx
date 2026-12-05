import { createSignal } from "solid-js";
import Checkbox from "sparks/Checkbox";
import Stack from "sparks/Stack";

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
