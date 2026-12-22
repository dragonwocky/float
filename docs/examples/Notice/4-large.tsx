import { Notice, Stack } from "@dragonwocky/float";

// read at arm's length, e.g. as each ticket's scanned
export default function Large() {
  return (
    <Stack class="max-w-xl">
      <Notice size="large" tone="success" title="Ada Lovelace">
        Checked in
      </Notice>
      <Notice size="large" tone="warning" title="Grace Hopper">
        Already checked in, 9:41am
      </Notice>
      <Notice size="large" tone="danger" title="Not a ticket">
        Try again, or find them by name.
      </Notice>
    </Stack>
  );
}
