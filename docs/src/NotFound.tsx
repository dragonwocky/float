import Button from "sparks/Button";
import Title from "sparks/Title";

export default function NotFound() {
  return (
    <>
      <Title title="Not found" description="There's no page here." />
      <Button href="/">Getting started</Button>
    </>
  );
}
