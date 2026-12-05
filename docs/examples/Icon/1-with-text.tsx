import Info from "@lucide/solid/icons/info";
import Lock from "@lucide/solid/icons/lock";
import Icon from "sparks/Icon";
import Stack from "sparks/Stack";
import Text from "sparks/Text";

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
        <Text tone="warning">
          This key expires in three days, after which requests made with it are refused.
        </Text>
      </Stack>
    </Stack>
  );
}
