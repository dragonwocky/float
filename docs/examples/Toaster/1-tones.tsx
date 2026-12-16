import { Button, Stack, toast } from "@dragonwocky/float";

export default function Tones() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Button onClick={() => toast("Link copied.")}>Neutral</Button>
      <Button onClick={() => toast.info("A new version is ready. Reload to use it.")}>Info</Button>
      <Button
        onClick={() =>
          toast.success("Passkey added", { description: "You can now sign in with Touch ID." })
        }
      >
        Success
      </Button>
      <Button onClick={() => toast.warning("Saved, but 2 rows were skipped as duplicates.")}>
        Warning
      </Button>
      <Button onClick={() => toast.danger("Couldn't reach the server. Try again shortly.")}>
        Danger
      </Button>
    </Stack>
  );
}
