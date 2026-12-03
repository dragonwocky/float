import { createSignal } from "solid-js";
import Button from "sparks/Button";
import Form from "sparks/Form";
import Heading from "sparks/Heading";
import Input from "sparks/Input";
import Modal from "sparks/Modal";

export default function Rename() {
  const [open, setOpen] = createSignal(false),
    [name, setName] = createSignal("Quarterly report");
  return (
    <>
      <Button onClick={() => setOpen(true)}>Rename</Button>
      <Modal open={open()} label="Rename" onClose={() => setOpen(false)}>
        <Form
          onSubmit={() => true}
          actions={
            <>
              <Button type="reset">Cancel</Button>
              <Button accent type="submit">
                Rename
              </Button>
            </>
          }
        >
          <Heading level={2}>Rename document</Heading>
          <Input label="Name" value={name()} setValue={setName} />
        </Form>
      </Modal>
    </>
  );
}
