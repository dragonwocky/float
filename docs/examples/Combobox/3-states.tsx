import { Combobox, Stack } from "@dragonwocky/sparks";

export default function States() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Combobox
        label="Reviewers"
        values={[]}
        setValues={() => {}}
        error="Add at least one reviewer."
      />
      <Combobox
        label="Labels"
        values={["archived"]}
        setValues={() => {}}
        hint="Archived projects can't be relabelled."
        disabled
      />
    </Stack>
  );
}
