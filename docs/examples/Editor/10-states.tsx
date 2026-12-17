import { Editor, Stack } from "@dragonwocky/float";

export default function States() {
  return (
    <Stack gap="group">
      <Editor mode="rich" label="Summary" optional error="Keep it under 200 words." />
      <Editor
        mode="rich"
        label="Terms"
        disabled
        json={{
          type: "doc",
          content: [
            { type: "paragraph", content: [{ type: "text", text: "Set by your organisation." }] },
          ],
        }}
      />
    </Stack>
  );
}
