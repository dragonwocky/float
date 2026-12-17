import { RichEditor, Stack } from "@dragonwocky/float";

export default function States() {
  return (
    <Stack gap="group">
      <RichEditor label="Summary" optional error="Keep it under 200 words." />
      <RichEditor
        label="Terms"
        disabled
        value={{
          type: "doc",
          content: [
            { type: "paragraph", content: [{ type: "text", text: "Set by your organisation." }] },
          ],
        }}
      />
    </Stack>
  );
}
