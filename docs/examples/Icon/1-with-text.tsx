import Info from "@lucide/solid/icons/info";
import Lock from "@lucide/solid/icons/lock";
import Icon from "sparks/Icon";
import Stack from "sparks/Stack";
import Text from "sparks/Text";

export default function WithText() {
  return (
    <Stack class="max-w-xs">
      <div class="flex items-center gap-2 text-sm">
        <Icon>
          <Lock />
        </Icon>
        <span>Private</span>
      </div>
      <div class="flex gap-2 text-sm text-sp-warning">
        <Icon>
          <Info />
        </Icon>
        <Text tone="warning">
          This key expires in three days, after which requests made with it are refused.
        </Text>
      </div>
    </Stack>
  );
}
