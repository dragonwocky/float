import { createSignal } from "solid-js";
import Input from "sparks/Input";
import Stack from "sparks/Stack";

export default function Field() {
  const [slug, setSlug] = createSignal("my project");
  return (
    <Stack gap="group" class="max-w-sm">
      <Input
        label="Email"
        type="email"
        autocomplete="email"
        placeholder="ada@example.com"
        required
      />
      <Input
        label="Slug"
        hint="Lowercase letters, numbers and dashes."
        value={slug()}
        setValue={setSlug}
        validate={(value) =>
          /^[a-z0-9-]+$/.test(value) ? undefined : "Use lowercase letters, numbers and dashes."
        }
        spellcheck={false}
      />
    </Stack>
  );
}
