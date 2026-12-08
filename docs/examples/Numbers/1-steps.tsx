import { Numbers, Stack, Text } from "@dragonwocky/sparks";

export default function Steps() {
  return (
    <Stack gap="related">
      <Text>To send an invoice:</Text>
      <Numbers>{["Add the client.", "Add each item.", "Download the PDF."]}</Numbers>
    </Stack>
  );
}
