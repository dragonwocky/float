import { Title } from "@dragonwocky/float";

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
