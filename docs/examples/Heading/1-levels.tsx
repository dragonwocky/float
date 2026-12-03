import Heading from "sparks/Heading";
import Text from "sparks/Text";

export default function Levels() {
  return (
    <>
      <Heading level={1}>Billing</Heading>
      <div class="mt-6">
        <Heading level={2}>Payment methods</Heading>
        <Heading level={3}>Default card</Heading>
        <Text tone="muted">Charged on the first of each month.</Text>
      </div>
    </>
  );
}
