import { Numbers, Text } from "@dragonwocky/float";

export default function Steps() {
  return (
    <div>
      <Text>To send an invoice:</Text>
      <Numbers>{["Add the client.", "Add each item.", "Download the PDF."]}</Numbers>
    </div>
  );
}
