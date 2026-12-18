import { Button, Dialog, Input } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function ADialog() {
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Rename</Button>
      <Dialog
        open={open()}
        title="Rename document"
        onClose={() => setOpen(false)}
        onSubmit={() => true}
        actions={
          <>
            <Button type="reset">Cancel</Button>
            <Button variant="accent" type="submit">
              Rename
            </Button>
          </>
        }
      >
        <Input label="Name" value="Quarterly report" />
      </Dialog>
    </>
  );
}
