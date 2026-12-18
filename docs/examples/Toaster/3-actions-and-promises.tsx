import { Button, Stack, toast } from "@dragonwocky/float";

// a pretend save, which fails one time in three
const save = () =>
  new Promise<number>((resolve, reject) =>
    setTimeout(() => (Math.random() < 2 / 3 ? resolve(3) : reject(new Error())), 1500),
  );

export default function ActionsAndPromises() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Button
        onClick={() =>
          toast("Message archived.", {
            action: {
              label: "Undo",
              onClick: () => toast("Message restored.", { duration: 4000 }),
            },
            duration: 8000,
          })
        }
      >
        Archive
      </Button>
      <Button
        onClick={() =>
          void toast
            .promise(save(), {
              loading: "Saving changes…",
              success: (rows) => `Saved ${rows} rows.`,
              error: "Couldn't save. Try again.",
            })
            .catch(() => {})
        }
      >
        Save
      </Button>
    </Stack>
  );
}
