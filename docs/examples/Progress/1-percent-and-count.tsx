import { Progress, Stack } from "@dragonwocky/sparks";

export default function PercentAndCount() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Progress label="Uploading report.pdf" value={64} />
      <Progress
        label="Importing contacts"
        value={3}
        max={8}
        format={(done) => `${done} of 8`}
        hint="You can leave this page while it runs."
      />
    </Stack>
  );
}
