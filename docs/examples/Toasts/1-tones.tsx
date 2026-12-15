import { Button, Stack, toast } from "@dragonwocky/float";

export default function Tones() {
  return (
    <Stack direction="horizontal" gap="related">
      <Button onClick={() => toast("Link copied.")}>Neutral</Button>
      <Button onClick={() => toast("A new version is ready. Reload to use it.", "info")}>
        Info
      </Button>
      <Button
        onClick={() => toast("Passkey added", "success", "You can now sign in with Touch ID.")}
      >
        Success
      </Button>
      <Button onClick={() => toast("Saved, but 2 rows were skipped as duplicates.", "warning")}>
        Warning
      </Button>
      <Button onClick={() => toast("Couldn't reach the server. Try again shortly.", "danger")}>
        Danger
      </Button>
    </Stack>
  );
}
