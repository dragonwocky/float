import { Button, Title } from "@dragonwocky/float";

// the top of every page: its heading, the pages it's under, and its actions
export default function ATitleWithActions() {
  return (
    <Title
      title="Billing"
      parents={[{ label: "Settings", href: "#" }]}
      description="Your plan, and the card it's paid with."
    >
      <Button variant="accent">Upgrade</Button>
    </Title>
  );
}
