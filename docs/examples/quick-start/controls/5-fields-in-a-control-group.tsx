import { Button, ControlGroup, Input, Select } from "@dragonwocky/float";

// a search with its scope: each field's label hidden, as the group's names them
export default function FieldsInAControlGroup() {
  return (
    <ControlGroup label="Search">
      <Select
        label="Scope"
        hideLabel
        value="all"
        options={[
          { value: "all", label: "Everywhere" },
          { value: "docs", label: "Docs" },
          { value: "code", label: "Code" },
        ]}
      />
      <Input label="Query" hideLabel type="search" placeholder="Search" />
      <Button variant="secondary">Go</Button>
    </ControlGroup>
  );
}
