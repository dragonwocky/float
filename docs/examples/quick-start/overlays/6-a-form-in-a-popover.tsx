import {
  Button,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Stack,
  toast,
} from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a field and its action, closed by what's submitted, as a click outside or escape would
export default function AFormInAPopover() {
  const [email, setEmail] = createSignal("");
  return (
    <Popover>
      <PopoverTrigger variant="secondary">Invite</PopoverTrigger>
      <PopoverContent label="Invite" class="w-80">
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
      </PopoverContent>
    </Popover>
  );
}
