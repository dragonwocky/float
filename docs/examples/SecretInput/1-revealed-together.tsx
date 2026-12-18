import { Button, SecretInput, Stack } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function RevealedTogether() {
  const [stripe, setStripe] = createSignal("sk_live_51Hc2e7Qx9"),
    [webhook, setWebhook] = createSignal("whsec_4f9a0c"),
    [all, setAll] = createSignal(false);
  return (
    <Stack gap="group" class="max-w-sm">
      <SecretInput
        label="Stripe key"
        value={stripe()}
        setValue={setStripe}
        revealed={all() || undefined}
      />
      <SecretInput
        label="Webhook secret"
        value={webhook()}
        setValue={setWebhook}
        revealed={all() || undefined}
      />
      <SecretInput label="New token" placeholder="Paste a token" hint="Shown while it's empty." />
      <Button variant="secondary" onClick={() => setAll(!all())}>
        {all() ? "Hide all" : "Reveal all"}
      </Button>
    </Stack>
  );
}
