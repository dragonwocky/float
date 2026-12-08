import { Heading, Stack, Text } from "@dragonwocky/sparks";

export default function Levels() {
  return (
    <Stack gap="group">
      <Heading level={1}>Billing</Heading>
      <Stack gap="related">
        <Heading level={2} id="payment-methods">
          Payment methods
        </Heading>
        <Heading level={3}>Default card</Heading>
        <Text tone="muted">Charged on the first of each month.</Text>
      </Stack>
    </Stack>
  );
}
