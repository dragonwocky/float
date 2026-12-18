import { Button, Dialog } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a choice that has to be made: no close button, and a click outside or Escape leaves it open
export default function NotDismissable() {
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Review terms</Button>
      <Dialog
        open={open()}
        dismissable={false}
        title="Updated terms"
        description="Accept them to keep using your workspace."
        onClose={() => setOpen(false)}
        actions={
          <>
            <Button type="button" onClick={() => setOpen(false)}>
              Decline
            </Button>
            <Button variant="accent" type="submit">
              Accept
            </Button>
          </>
        }
        onSubmit={() => true}
      />
    </>
  );
}
