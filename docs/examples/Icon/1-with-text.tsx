import Info from "@lucide/solid/icons/info";
import Lock from "@lucide/solid/icons/lock";
import Icon from "sparks/Icon";
import Stack from "sparks/Stack";

export default function WithText() {
  return (
    <Stack class="max-w-xs text-sm">
      <div class="flex gap-2">
        <Icon>
          <Lock />
        </Icon>
        <span>Private</span>
      </div>
      <div class="flex gap-2 text-sp-warning">
        <Icon>
          <Info />
        </Icon>
        <span>This key expires in three days, after which requests made with it are refused.</span>
      </div>
    </Stack>
  );
}
