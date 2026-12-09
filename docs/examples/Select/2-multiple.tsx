import { Select } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function Multiple() {
  const [tags, setTags] = createSignal(["bug"]);
  return (
    <Select
      label="Labels"
      placeholder="All labels"
      values={tags()}
      setValues={setTags}
      clearTo="all"
      options={[
        { value: "bug", label: "Bug" },
        { value: "feature", label: "Feature" },
        { value: "docs", label: "Docs" },
      ]}
    />
  );
}
