import { Icon, Stack, Text } from "@dragonwocky/float";
import Info from "@lucide/solid/icons/info";
import Lock from "@lucide/solid/icons/lock";

export default function WithText() {
  return (
    <Stack class="max-w-xs">
      <Stack orientation="horizontal" gap="related">
        <Icon>
          <Lock />
        </Icon>
        <Text>Private</Text>
      </Stack>
      <Stack orientation="horizontal" gap="related" align="start">
        <Icon tone="warning">
          <Info />
        </Icon>
        <Text>This key expires in three days, after which requests made with it are refused.</Text>
      </Stack>
    </Stack>
  );
}
