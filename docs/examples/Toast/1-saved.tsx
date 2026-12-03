import Button from "sparks/Button";
import Stack from "sparks/Stack";
import { toast } from "sparks/Toast";

export default function Saved() {
  return (
    <Stack direction="horizontal" gap="related">
      <Button onClick={() => toast("Changes saved.", "success")}>Save</Button>
      <Button onClick={() => toast("Couldn't reach the server. Try again shortly.", "danger")}>
        Fail
      </Button>
    </Stack>
  );
}
