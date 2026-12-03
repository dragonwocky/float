import Button from "sparks/Button";
import Form from "sparks/Form";
import Input from "sparks/Input";
import Surface from "sparks/Surface";

export default function InACard() {
  return (
    <Surface class="max-w-md">
      <Form
        onSubmit={() => new Promise((saved) => setTimeout(() => saved(true), 1000))}
        actions={
          <>
            <Button type="reset">Cancel</Button>
            <Button accent type="submit">
              Rename
            </Button>
          </>
        }
      >
        <Input label="Name" value="Quarterly report" />
      </Form>
    </Surface>
  );
}
