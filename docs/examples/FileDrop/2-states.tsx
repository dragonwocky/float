import FileDrop from "sparks/FileDrop";
import Stack from "sparks/Stack";

export default function States() {
  return (
    <Stack gap="group" class="max-w-md">
      <FileDrop label="Logo" accept="image/*" files={[]} setFiles={() => {}} error="Add a logo." />
      <FileDrop
        label="Contract"
        files={[]}
        setFiles={() => {}}
        hint="Uploads open once it's been signed."
        disabled
      />
    </Stack>
  );
}
