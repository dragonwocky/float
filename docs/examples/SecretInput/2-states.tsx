import { SecretInput, Stack } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function States() {
  const [token, setToken] = createSignal("ghp_8f2k"),
    [shown, setShown] = createSignal(false);
  return (
    <Stack gap="group" class="max-w-sm">
      <SecretInput
        label="GitHub token"
        value={token()}
        setValue={setToken}
        validate={(value) =>
          value.startsWith("ghp_") ? undefined : "GitHub tokens start with ghp_."
        }
        revealed={shown()}
        setRevealed={setShown}
      />
      <SecretInput
        label="Signing key"
        value="sk_9c1d"
        error="This key was revoked. Paste a new one."
      />
      <SecretInput
        label="Value"
        revealable={false}
        placeholder="Paste a value"
        hint="Shown only while it's focused."
      />
      <SecretInput label="Deploy key" value="dk_33a7" disabled />
    </Stack>
  );
}
