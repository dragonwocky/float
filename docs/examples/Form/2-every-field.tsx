import { createSignal } from "solid-js";
import Combobox from "sparks/Combobox";
import FileDrop from "sparks/FileDrop";
import Input from "sparks/Input";
import Radio from "sparks/Radio";
import Segmented from "sparks/Segmented";
import Select from "sparks/Select";
import Slider from "sparks/Slider";
import Stack from "sparks/Stack";
import Textarea from "sparks/Textarea";

// every field is drawn in a Field, so their labels, hints and errors line up
export default function EveryField() {
  const [name, setName] = createSignal(""),
    [region, setRegion] = createSignal("syd"),
    [about, setAbout] = createSignal(""),
    [replicas, setReplicas] = createSignal(2),
    [tags, setTags] = createSignal(["web"]),
    [visibility, setVisibility] = createSignal("private"),
    [plan, setPlan] = createSignal("hobby"),
    [files, setFiles] = createSignal<File[]>([]);
  return (
    <Stack gap="group" class="max-w-md">
      <Input
        label="Name"
        value={name()}
        setValue={setName}
        hint="Lowercase letters, numbers and dashes."
        error={
          /^[a-z0-9-]*$/.test(name()) ? undefined : "Use lowercase letters, numbers and dashes."
        }
      />
      <Select
        label="Region"
        value={region()}
        setValue={setRegion}
        hint="Where it runs. It can't be moved later."
        options={[
          { value: "syd", label: "Sydney" },
          { value: "fra", label: "Frankfurt" },
          { value: "iad", label: "Virginia" },
        ]}
      />
      <Textarea
        label="Description"
        value={about()}
        setValue={setAbout}
        hint="Shown to everyone in your team."
      />
      <Slider
        label="Replicas"
        value={replicas()}
        setValue={setReplicas}
        min={1}
        max={8}
        hint="More replicas handle more traffic."
      />
      <Combobox
        label="Tags"
        values={tags()}
        setValues={setTags}
        suggestions={["api", "web", "worker", "cron"]}
        hint="Press Enter after each."
      />
      <Segmented
        label="Visibility"
        value={visibility()}
        setValue={setVisibility}
        hint="Public projects can be viewed by anyone with the link."
        options={[
          { value: "private", label: "Private" },
          { value: "public", label: "Public" },
        ]}
      />
      <Radio
        label="Plan"
        value={plan()}
        setValue={setPlan}
        hint="Change it at any time."
        options={[
          { value: "hobby", label: "Hobby", description: "For personal projects." },
          { value: "pro", label: "Pro", description: "For teams, with custom domains." },
        ]}
      />
      <FileDrop
        label="Icon"
        files={files()}
        setFiles={setFiles}
        accept="image/*"
        hint="A square PNG or SVG."
      />
    </Stack>
  );
}
