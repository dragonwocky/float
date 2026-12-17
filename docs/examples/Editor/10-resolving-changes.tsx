import { Button, CodeEditor, Editor, Form, withConflicts } from "@dragonwocky/float";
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
  const [code, setCode] = createSignal(withConflicts(deployed, next));
  return (
    <Form onSubmit={() => true}>
      <Editor
        label="Caddyfile"
        hideLabel
        actions={
          <Button variant="accent" type="submit">
            Save
          </Button>
        }
      >
        <CodeEditor name="Caddyfile" value={code()} setValue={setCode} />
      </Editor>
    </Form>
  );
}
