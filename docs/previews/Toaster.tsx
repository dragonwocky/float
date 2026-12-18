import { Button, Icon, Stack, Surface, Text } from "@dragonwocky/float";
import { CheckCircleIcon } from "@solar-icons/solid-v2/bold/check-circle";
import { CloseIcon } from "@solar-icons/solid-v2/bold/close";
import { DangerTriangleIcon } from "@solar-icons/solid-v2/bold/danger-triangle";
import type { JSX } from "@solidjs/web";

// open, as they're stacked in the corner
function Toast(props: { icon: JSX.Element; message: string; description?: string }) {
  return (
    <Surface variant="overlay" pad="tight" class="flex w-80 items-start gap-1">
      <Stack
        orientation="horizontal"
        gap="related"
        align="start"
        wrap={false}
        class="grow py-1.5 pl-2"
      >
        {props.icon}
        <Stack gap="related">
          <Text size="small" class="font-medium">
            {props.message}
          </Text>
          <Text size="small" tone="muted">
            {props.description}
          </Text>
        </Stack>
      </Stack>
      <Button size="small" label="Dismiss">
        <Icon>
          <CloseIcon />
        </Icon>
      </Button>
    </Surface>
  );
}

export default function Toaster() {
  return (
    <Stack gap="related">
      <Toast
        icon={
          <Icon tone="warning">
            <DangerTriangleIcon />
          </Icon>
        }
        message="Storage is almost full"
        description="9.6 of 10 GB used."
      />
      <Toast
        icon={
          <Icon tone="success">
            <CheckCircleIcon />
          </Icon>
        }
        message="Changes saved"
        description="Deployed to production."
      />
    </Stack>
  );
}
