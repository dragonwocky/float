import { Button, Form, Input, Modal, mod, toast } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a form to add an issue, opened with mod ⇧ I or its button, and closed once it's saved
export default function AFormOpenedByAShortcut() {
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>New issue</Button>
      <Modal
        label="New issue"
        shortcut={[mod, "⇧", "I"]}
        open={open()}
        setOpen={setOpen}
        class="w-full max-w-lg"
      >
        <Form
          onSubmit={() => {
            setOpen(false);
            toast.success("Issue added.");
            return true;
          }}
          actions={
            <Button variant="accent" type="submit">
              Add issue
            </Button>
          }
        >
          <Input label="Title" placeholder="Search doesn't find archived projects" required />
        </Form>
      </Modal>
    </>
  );
}
