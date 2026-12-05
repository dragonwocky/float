import { createSignal } from "solid-js";
import FileDrop from "sparks/FileDrop";

export default function Attachments() {
  const [files, setFiles] = createSignal<File[]>([]);
  return (
    <FileDrop
      label="Attachments"
      files={files()}
      setFiles={setFiles}
      accept="image/*,.pdf"
      multiple
      hint="Images or PDFs."
      class="max-w-md"
    />
  );
}
