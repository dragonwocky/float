import Info from "@lucide/solid/icons/info";
import Lock from "@lucide/solid/icons/lock";
import { Icon, Stack, Text } from "sparks";

export default function WithText() {
  return (
    <Stack class="max-w-xs">
      <Stack direction="horizontal" gap="related">
        <Icon>
          <Lock />
        </Icon>
        <Text>Private</Text>
      </Stack>
      <Stack direction="horizontal" gap="related" align="start">
        <Icon tone="warning">
          <Info />
        </Icon>
        <Text tone="warning" class="flex-1">
          This key expires in three days, after which requests made with it are refused.
        </Text>
      </Stack>
    </Stack>
  );
}
