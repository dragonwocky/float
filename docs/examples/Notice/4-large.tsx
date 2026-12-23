import { Notice, Stack } from "@dragonwocky/float";

// read at arm's length, e.g. as each ticket's scanned
export default function Large() {
  return (
    <Stack class="max-w-xl">
      <Notice size="large" tone="neutral" title="Ready to scan">
        Hold a ticket up to the camera.
      </Notice>
      <Notice size="large" title="Ticket for two">
        Hand them two wristbands.
      </Notice>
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
