import { Button, Title } from "@dragonwocky/float";

export default function WithActions() {
  return (
    <Title title="Settings" description="Your name, your email, and how you're notified.">
      <Button variant="accent">Save</Button>
    </Title>
  );
}
