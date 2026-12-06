import Numbered from "sparks/Numbered";
import Stack from "sparks/Stack";
import Text from "sparks/Text";

export default function Steps() {
  return (
    <Stack gap="related">
      <Text>To send an invoice:</Text>
      <Numbered>{["Add the client.", "Add each item.", "Download the PDF."]}</Numbered>
    </Stack>
  );
}
