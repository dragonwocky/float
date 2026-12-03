import Button from "sparks/Button";
import Text from "sparks/Text";
import Title from "sparks/Title";

export default function NotFound() {
  return (
    <>
      <Title title="Not found" />
      <Text tone="muted">There's no page here.</Text>
      <div class="mt-6">
        <Button href="/">Getting started</Button>
      </div>
    </>
  );
}
