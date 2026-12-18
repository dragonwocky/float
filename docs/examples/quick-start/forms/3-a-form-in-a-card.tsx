import {
  Button,
  Checkbox,
  DateRangeInput,
  Fieldset,
  FileDrop,
  Form,
  Input,
  Radios,
  Select,
  Stack,
  Surface,
  TagInput,
  Textarea,
  TimeInput,
  toast,
} from "@dragonwocky/float";
import { createSignal } from "solid-js";

const people = ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Katherine Johnson"];

// a Form waits for what's submitted to be saved, and won't submit while a field has an error.
// fields answered together share a Fieldset, and each picks its control by the answer it takes
export default function AFormInACard() {
  const [title, setTitle] = createSignal(""),
    [from, setFrom] = createSignal<string>(),
    [to, setTo] = createSignal<string>(),
    [reminder, setReminder] = createSignal<string | undefined>("09:00"),
    [room, setRoom] = createSignal<string>(),
    [guests, setGuests] = createSignal(["Grace Hopper"]),
    [kind, setKind] = createSignal("in-person"),
    [remind, setRemind] = createSignal(true),
    [notify, setNotify] = createSignal(true),
    [notes, setNotes] = createSignal(""),
    [files, setFiles] = createSignal<File[]>([]);
  return (
    <Surface class="max-w-lg">
      <Form
        onSubmit={() =>
          new Promise((saved) =>
            setTimeout(() => {
              toast.success(`${title() || "Event"} saved`, {
                description: `${guests().length} invited.`,
                duration: 4000,
              });
              saved(true);
            }, 1000),
          )
        }
        actions={
          <>
            <Button type="reset">Cancel</Button>
            <Button variant="accent" type="submit">
              Save
            </Button>
          </>
        }
      >
        <Stack gap="group">
          <Input
            label="Title"
            value={title()}
            setValue={setTitle}
            validate={(value) => (value.trim() ? undefined : "Give it a title.")}
          />
          <DateRangeInput
            label="When"
            time
            from={from()}
            to={to()}
            setFrom={setFrom}
            setTo={setTo}
          />
          <Radios
            label="Where"
            value={kind()}
            setValue={setKind}
            options={[
              { value: "in-person", label: "In person" },
              { value: "online", label: "Online", description: "A link is sent with the invite." },
            ]}
          />
          <Select
            label="Room"
            optional
            placeholder="Choose a room"
            disabled={kind() === "online"}
            value={room()}
            setValue={setRoom}
            options={[
              { value: "harbour", label: "Harbour" },
              { value: "bridge", label: "Bridge" },
              { value: "garden", label: "Garden" },
            ]}
          />
          <TagInput
            label="Guests"
            values={guests()}
            setValues={setGuests}
            suggestions={people}
            hint="Pick from your team, or type an email."
          />
          <Fieldset label="Notifications">
            <Stack>
              <Checkbox label="Remind me" checked={remind()} setChecked={setRemind} />
              <TimeInput
                label="Reminder"
                hideLabel
                disabled={!remind()}
                value={reminder()}
                setValue={setReminder}
                step={15}
              />
              <Checkbox
                label="Tell guests when it changes"
                checked={notify()}
                setChecked={setNotify}
              />
            </Stack>
          </Fieldset>
          <Textarea label="Notes" optional value={notes()} setValue={setNotes} />
          <FileDrop
            label="Attachments"
            optional
            variant="compact"
            multiple
            files={files()}
            setFiles={setFiles}
          />
        </Stack>
      </Form>
    </Surface>
  );
}
