import { Button, Editor, Form, RichEditor } from "@dragonwocky/float";
import { createSignal } from "solid-js";

const published = `# Release notes

Version 2.4 is out, with faster search.

- Search results load as you type
- Exports keep their filters
`,
  draft = `# Release notes

Version 2.4 is out, with faster search and dark mode.

- Search results load as you type
- Dark mode follows your device
`;

// the draft, merged with what's published: resolved as its source, then formatted again
export default function AMergeInFormattedText() {
  const [notes, setNotes] = createSignal(draft);
  return (
    <Form onSubmit={() => true}>
      <Editor
        label="Release notes"
        actions={
          <Button size="small" variant="accent" type="submit">
            Publish
          </Button>
        }
      >
        <RichEditor value={notes()} setValue={setNotes} merge={published} />
      </Editor>
    </Form>
  );
}
