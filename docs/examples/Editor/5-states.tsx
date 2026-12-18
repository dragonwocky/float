import { Editor, RichEditor, Stack } from "@dragonwocky/float";

export default function States() {
  return (
    <Stack gap="group">
      <Editor label="Summary" optional error="Keep it under 200 words.">
        <RichEditor />
      </Editor>
      <Editor label="Terms" disabled>
        <RichEditor
          json={{
            type: "doc",
            content: [
              { type: "paragraph", content: [{ type: "text", text: "Set by your organisation." }] },
            ],
          }}
        />
      </Editor>
    </Stack>
  );
}
