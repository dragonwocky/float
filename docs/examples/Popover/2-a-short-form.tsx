import { Button, Input, Popover, Stack, toast } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a field and its action, closed by what's submitted, as a click outside or escape would
export default function AShortForm() {
  const [email, setEmail] = createSignal("");
  return (
    <Popover
      label="Invite"
      class="w-80"
      content={
        <form
          onSubmit={(event) => {
            event.preventDefault();
            event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover();
            toast.success(`Invited ${email()}.`);
            setEmail("");
          }}
        >
          <Stack gap="related">
            <Input label="Email" type="email" required value={email()} setValue={setEmail} />
            <Button type="submit" variant="accent" class="self-end">
              Invite
            </Button>
          </Stack>
        </form>
      }
    >
      <Button variant="secondary">Invite</Button>
    </Popover>
  );
}
