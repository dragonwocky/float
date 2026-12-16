import { Button, Dialog, Text } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a choice that has to be made: no close button, and a click outside or Escape leaves it open
export default function NotDismissable() {
  const [open, setOpen] = createSignal(false),
    [answer, setAnswer] = createSignal<string>();
  return (
    <>
      <Button onClick={() => setOpen(true)}>Review terms</Button>
      <Text tone="muted">{answer() ?? "Not answered yet."}</Text>
      <Dialog
        open={open()}
        dismissable={false}
        title="Updated terms"
        description="Accept them to keep using your workspace."
        onClose={() => setOpen(false)}
        actions={
          <>
            <Button
              type="button"
              onClick={() => {
                setAnswer("Declined.");
                setOpen(false);
              }}
            >
              Decline
            </Button>
            <Button variant="accent" type="submit">
              Accept
            </Button>
          </>
        }
        onSubmit={() => {
          setAnswer("Accepted.");
          return true;
        }}
      />
    </>
  );
}
