import Button from "sparks/Button";
import Title from "sparks/Title";

export default function WithActions() {
  return (
    <Title title="Quarterly report" parent={{ label: "Documents", href: "/components/Title" }}>
      <Button accent>Share</Button>
    </Title>
  );
}
