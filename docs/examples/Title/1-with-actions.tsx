import Button from "sparks/Button";
import Title from "sparks/Title";

export default function WithActions() {
  return (
    <Title title="Settings" description="Your name, your email, and how you're notified.">
      <Button accent>Save</Button>
    </Title>
  );
}
