import { Button, Command, Form, Input, mod, toast } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// any Modal a shortcut opens, beside the app's search: here, a form to add an issue, opened
// with mod ⇧ I or its button, and closed once it's saved
export default function AForm() {
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>New issue</Button>
      <Command label="New issue" shortcut={[mod, "⇧", "I"]} open={open()} setOpen={setOpen}>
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
      </Command>
    </>
  );
}
