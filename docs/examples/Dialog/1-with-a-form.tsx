import { Button, Dialog, Input } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function WithAForm() {
  const [open, setOpen] = createSignal(false),
    [name, setName] = createSignal("Quarterly report");
  return (
    <>
      <Button onClick={() => setOpen(true)}>Rename</Button>
      <Dialog
        open={open()}
        title="Rename document"
        description="Its new name shows wherever it's listed."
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
        <Input label="Name" value={name()} setValue={setName} />
      </Dialog>
    </>
  );
}
