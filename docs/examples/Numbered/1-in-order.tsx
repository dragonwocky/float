import { Numbered, Text } from "@dragonwocky/float";

export default function InOrder() {
  return (
    <div>
      <Text>To send an invoice:</Text>
      <Numbered>{["Add the client.", "Add each item.", "Download the PDF."]}</Numbered>
    </div>
  );
}
