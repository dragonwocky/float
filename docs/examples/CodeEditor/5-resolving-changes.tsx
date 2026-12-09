import { Button, CodeEditor, Form, withConflicts } from "@dragonwocky/float";
import { createSignal } from "solid-js";

const deployed = `app.example.com {
  reverse_proxy app:3000
  encode gzip
}
`,
  next = `app.example.com {
  reverse_proxy app:8080
  encode gzip
  header -Server
}
`;

export default function ResolvingChanges() {
  const [code, setCode] = createSignal(
    withConflicts(deployed, next, { before: "deployed", after: "1.2.0" }),
  );
  return (
    <Form onSubmit={() => true}>
      <CodeEditor
        label="Caddyfile"
        filename="Caddyfile"
        value={code()}
        setValue={setCode}
        actions={
          <Button accent type="submit">
            Save
          </Button>
        }
      />
    </Form>
  );
}
