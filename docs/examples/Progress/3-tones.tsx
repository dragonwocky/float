import { Progress, Stack } from "@dragonwocky/float";

export default function Tones() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Progress label="Backup" value={100} tone="success" hint="Finished." />
      <Progress label="Syncing" value={72} tone="warning" hint="Slower than usual." />
      <Progress label="Restoring" value={40} tone="danger" hint="Some files failed." />
    </Stack>
  );
}
