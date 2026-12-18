import { Progress, Spinner, Stack, Text } from "@dragonwocky/float";

// a Spinner for a wait of unknown length, Progress for one whose length is known
export default function ASpinnerAndProgress() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Text>
        <Spinner label="" /> Syncing 3 files
      </Text>
      <Progress label="Uploading report.pdf" value={64} />
    </Stack>
  );
}
