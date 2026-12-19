import { Button, Dialog, Input, Notice, toast } from "@dragonwocky/float";
import { createSignal, Show } from "solid-js";

// stands in for your api; fails now and then, to show the error
const remove = (name: string) =>
  new Promise<void>((done, fail) =>
    setTimeout(
      () => (Math.random() < 0.3 ? fail(new Error(`Couldn't delete ${name}.`)) : done()),
      800,
    ),
  );

// asks for the name of what's deleted first; a failure is shown in the dialog, and success in a
// toast once it's closed
export default function ADialogWithANotice() {
  const name = "website",
    [open, setOpen] = createSignal(false),
    [typed, setTyped] = createSignal(""),
    [error, setError] = createSignal<string>(),
    // shown in the dialog, as a toast behind it would be missed
    [failed, setFailed] = createSignal<string>(),
    close = () => {
      setOpen(false);
      setTyped("");
      setError(undefined);
      setFailed(undefined);
    };
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete project</Button>
      <Dialog
        open={open()}
        title={`Delete ${name}?`}
        description="Its services and their data are deleted too, and can't be brought back."
        onClose={close}
        actions={
          <>
            <Button type="reset">Cancel</Button>
            <Button variant="danger" type="submit">
              Delete
            </Button>
          </>
        }
        onSubmit={async () => {
          if (typed() !== name) return void setError(`Type ${name} to confirm.`);
          try {
            setFailed(undefined);
            await remove(name);
            close();
            toast.success(`Deleted ${name}.`);
            return true;
          } catch (failure) {
            setFailed(`${(failure as Error).message} Try again in a moment.`);
            return undefined;
          }
        }}
      >
        <Show when={failed()}>
          {(message) => (
            <Notice tone="danger" live>
              {message()}
            </Notice>
          )}
        </Show>
        <Input
          label={`Type ${name} to confirm`}
          value={typed()}
          setValue={(value) => {
            setTyped(value);
            setError(undefined);
          }}
          error={error()}
          autocomplete="off"
          spellcheck={false}
        />
      </Dialog>
    </>
  );
}
