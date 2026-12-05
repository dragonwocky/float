import { createSignal } from "solid-js";
import Checkbox from "sparks/Checkbox";
import Stack from "sparks/Stack";

export default function States() {
  const [terms, setTerms] = createSignal(false),
    [digest, setDigest] = createSignal(true);
  return (
    <Stack>
      <Checkbox
        label="Send me a weekly digest"
        hint="Every Monday, of what changed in your projects."
        checked={digest()}
        setChecked={setDigest}
      />
      <Checkbox
        label="I accept the terms"
        error={terms() ? undefined : "Accept the terms to continue."}
        checked={terms()}
        setChecked={setTerms}
      />
      <Checkbox label="Keep a copy on this device" disabled checked={false} />
    </Stack>
  );
}
