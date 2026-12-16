import { Points, Text } from "@dragonwocky/float";

export default function Steps() {
  return (
    <div>
      <Text>To send an invoice:</Text>
      <Points ordered>{["Add the client.", "Add each item.", "Download the PDF."]}</Points>
    </div>
  );
}
