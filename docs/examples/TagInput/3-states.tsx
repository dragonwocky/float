import { TagInput, Stack } from "@dragonwocky/float";

export default function States() {
  return (
    <Stack gap="group" class="max-w-sm">
      <TagInput
        label="Reviewers"
        values={[]}
        setValues={() => {}}
        error="Add at least one reviewer."
      />
      <TagInput
        label="Labels"
        values={["archived"]}
        setValues={() => {}}
        hint="Archived projects can't be relabelled."
        disabled
      />
    </Stack>
  );
}
