import Button from "sparks/Button";
import { Inline } from "sparks/Stack";
import { toast } from "sparks/Toast";

export default function Saved() {
  return (
    <Inline gap="related">
      <Button onClick={() => toast("Changes saved.", "success")}>Save</Button>
      <Button onClick={() => toast("Couldn't reach the server. Try again shortly.", "danger")}>
        Fail
      </Button>
    </Inline>
  );
}
