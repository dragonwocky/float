import Bullets from "sparks/Bullets";
import Stack from "sparks/Stack";
import Text from "sparks/Text";

export default function PointsAndSteps() {
  return (
    <Stack gap="group">
      <Bullets>
        {[
          "Invoices are numbered in order, per year.",
          <>
            Amounts are in your <strong>default currency</strong> unless set on the invoice.
          </>,
        ]}
      </Bullets>
      <Text>To send one:</Text>
      <Bullets numbered>{["Add the client.", "Add each item.", "Download the PDF."]}</Bullets>
    </Stack>
  );
}
