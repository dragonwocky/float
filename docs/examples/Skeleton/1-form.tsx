import { Button, Input, Skeleton, Stack } from "@dragonwocky/float";

export default function Form() {
  return (
    <Skeleton class="max-w-sm">
      <Stack align="start">
        <Input label="Name" value="Stand-in name" class="w-full" />
        <Button variant="accent">Save</Button>
      </Stack>
    </Skeleton>
  );
}
