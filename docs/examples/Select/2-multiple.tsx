import { Select } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function Multiple() {
  const [tags, setTags] = createSignal(["bug"]);
  return (
    <Select
      label="Labels"
      placeholder="All labels"
      values={tags()}
      setValues={setTags}
      options={[
        { value: "bug", label: "Bug" },
        { value: "feature", label: "Feature" },
        { value: "docs", label: "Docs" },
      ]}
    />
  );
}
