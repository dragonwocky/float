import { Icon, Stack, Text } from "@dragonwocky/float";
import { InfoCircleIcon } from "@solar-icons/solid-v2/bold/info-circle";
import { LockIcon } from "@solar-icons/solid-v2/bold/lock";

export default function WithText() {
  return (
    <Stack class="max-w-xs">
      <Stack orientation="horizontal" gap="related">
        <Icon>
          <LockIcon />
        </Icon>
        <Text>Private</Text>
      </Stack>
      <Stack orientation="horizontal" gap="related" align="start">
        <Icon tone="warning">
          <InfoCircleIcon />
        </Icon>
        <Text>This key expires in three days, after which requests made with it are refused.</Text>
      </Stack>
    </Stack>
  );
}
