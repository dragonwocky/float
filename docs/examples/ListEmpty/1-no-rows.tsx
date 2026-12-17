import { Button, Heading, Icon, List, ListEmpty, Stack, Text } from "@dragonwocky/float";
import Folder from "@lucide/solid/icons/folder";

// laid out by you: here why it's empty, and a way to add the first
export default function NoRows() {
  return (
    <List class="max-w-xl">
      <ListEmpty>
        <Stack gap="group" align="start">
          <span class="flex size-10 items-center justify-center rounded-md bg-fl-fg/8">
            <Icon tone="muted">
              <Folder />
            </Icon>
          </span>
          <Stack gap="related">
            <Heading level={3}>No documents yet</Heading>
            <Text tone="muted">Documents you make or upload show here.</Text>
          </Stack>
          <Button variant="secondary">Upload</Button>
        </Stack>
      </ListEmpty>
    </List>
  );
}
