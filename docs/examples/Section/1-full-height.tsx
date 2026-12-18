import { Section, Text } from "@dragonwocky/float";

export default function FullHeight() {
  return (
    <>
      <Section title="Overview" id="overview">
        <Text>Three services, all running, deployed from main an hour ago.</Text>
      </Section>
      <Section title="Usage" id="usage">
        <Text>1.2 million requests this month, 8% more than last month.</Text>
      </Section>
      <Section title="Billing" id="billing">
        <Text>$48 so far this month, charged on the first.</Text>
      </Section>
    </>
  );
}
