import Title from "sparks/Title";

export default function Nested() {
  return (
    <Title
      title="Quarterly report"
      parents={[
        { label: "Documents", href: "/components/Title" },
        { label: "Finance", href: "/components/Title" },
        { label: "2026", href: "/components/Title" },
      ]}
    />
  );
}
