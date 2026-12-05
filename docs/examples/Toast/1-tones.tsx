import Button from "sparks/Button";
import Stack from "sparks/Stack";
import { toast } from "sparks/Toast";

export default function Tones() {
  return (
    <Stack direction="horizontal" gap="related">
      <Button onClick={() => toast("Link copied.")}>Neutral</Button>
      <Button onClick={() => toast("A new version is ready. Reload to use it.", "info")}>
        Info
      </Button>
      <Button onClick={() => toast("Changes saved.", "success")}>Success</Button>
      <Button onClick={() => toast("Saved, but 2 rows were skipped as duplicates.", "warning")}>
        Warning
      </Button>
      <Button onClick={() => toast("Couldn't reach the server. Try again shortly.", "danger")}>
        Danger
      </Button>
    </Stack>
  );
}
