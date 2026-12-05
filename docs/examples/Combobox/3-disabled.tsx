import Combobox from "sparks/Combobox";

export default function Disabled() {
  return (
    <Combobox
      label="Labels"
      values={["archived"]}
      setValues={() => {}}
      hint="Archived projects can't be relabelled."
      disabled
      class="max-w-sm"
    />
  );
}
