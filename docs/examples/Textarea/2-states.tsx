import { Stack, Textarea } from "@dragonwocky/float";

export default function States() {
  return (
    <Stack gap="group" class="max-w-md">
      <Textarea label="Description" hint="Markdown is supported." />
      <Textarea label="Release notes" error="Add a line about what changed." />
      <Textarea label="Changelog" value="Generated when this release is published." disabled />
    </Stack>
  );
}
