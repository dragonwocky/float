import { Title } from "@dragonwocky/sparks";

export default function Nested() {
  return (
    <Title
      title="Quarterly report"
      parents={[
        { label: "Documents", href: "#" },
        { label: "Finance", href: "#" },
        { label: "2026", href: "#" },
      ]}
    />
  );
}
