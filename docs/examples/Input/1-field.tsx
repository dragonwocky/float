import { createSignal } from "solid-js";
import Input from "sparks/Input";
import Stack from "sparks/Stack";

export default function Field() {
  const [slug, setSlug] = createSignal("my project"),
    error = () =>
      /^[a-z0-9-]+$/.test(slug()) ? undefined : "Use lowercase letters, numbers and dashes.";
  return (
    <Stack gap="group" class="max-w-sm">
      <Input label="Email" type="email" autocomplete="email" placeholder="ada@example.com" />
      <Input label="Slug" value={slug()} setValue={setSlug} error={error()} spellcheck={false} />
    </Stack>
  );
}
