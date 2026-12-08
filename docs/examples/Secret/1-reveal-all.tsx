import { Button, Secret, Stack } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function RevealAll() {
  const [stripe, setStripe] = createSignal("sk_live_51Hc2e7Qx9"),
    [webhook, setWebhook] = createSignal("whsec_4f9a0c"),
    [all, setAll] = createSignal(false);
  return (
    <Stack gap="group" class="max-w-sm">
      <Secret
        label="Stripe key"
        value={stripe()}
        setValue={setStripe}
        revealed={all() || undefined}
      />
      <Secret
        label="Webhook secret"
        value={webhook()}
        setValue={setWebhook}
        revealed={all() || undefined}
      />
      <Secret label="New token" placeholder="Paste a token" hint="Shown while it's empty." />
      <Button onClick={() => setAll(!all())}>{all() ? "Hide all" : "Reveal all"}</Button>
    </Stack>
  );
}
