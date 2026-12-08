import { Button, Form, Input, Surface } from "@dragonwocky/sparks";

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
