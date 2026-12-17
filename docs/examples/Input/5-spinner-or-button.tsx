import { Button, Icon, Input, Spinner, Stack } from "@dragonwocky/float";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { createSignal } from "solid-js";

export default function SpinnerOrButton() {
  const [name, setName] = createSignal("ada"),
    url = "https://api.example.com/v1";
  return (
    <Stack gap="group" class="max-w-sm">
      {/* checked as it's typed; the spinner says so while it is */}
      <Input
        label="Username"
        value={name()}
        setValue={setName}
        suffix={<Spinner label="Checking" />}
      />
      {/* a small button for what's done with the value */}
      <Input
        label="API URL"
        value={url}
        suffix={
          <Button size="small" label="Copy URL" onClick={() => navigator.clipboard.writeText(url)}>
            <Icon>
              <CopyIcon />
            </Icon>
          </Button>
        }
      />
    </Stack>
  );
}
