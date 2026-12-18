import { Button, DateInput, Input, Select, Switch, TableEditor } from "@dragonwocky/float";
import { createSignal } from "solid-js";

type Member = { id: string; email: string; role: string; starts: string; notify: boolean };

const roles = [
  { value: "owner", label: "Owner" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
];

export default function AnyControl() {
  const [members, setMembers] = createSignal<Member[]>([
    { id: "1", email: "ada@example.com", role: "owner", starts: "2026-01-12", notify: true },
    { id: "2", email: "lin@example.com", role: "editor", starts: "2026-03-02", notify: false },
  ]);
  return (
    <TableEditor
      label="Team"
      rows={members()}
      setRows={setMembers}
      // emails can be edited, so rows are told apart by id
      key={(member) => member.id}
      actions={
        <Button
          size="small"
          onClick={() =>
            setMembers([
              ...members(),
              { id: crypto.randomUUID(), email: "", role: "viewer", starts: "", notify: true },
            ])
          }
        >
          Add member
        </Button>
      }
      columns={[
        {
          label: "Email",
          cell: (member, set, i) => (
            <Input
              label={`Email of member ${i + 1}`}
              hideLabel
              type="email"
              required
              placeholder="name@example.com"
              value={member().email}
              setValue={(email) => set({ ...member(), email })}
            />
          ),
        },
        {
          label: "Role",
          width: "8rem",
          cell: (member, set, i) => (
            <Select
              label={`Role of member ${i + 1}`}
              hideLabel
              options={roles}
              value={member().role}
              setValue={(role) => set({ ...member(), role })}
            />
          ),
        },
        {
          label: "Starts",
          width: "10rem",
          cell: (member, set, i) => (
            <DateInput
              label={`Start date of member ${i + 1}`}
              hideLabel
              value={member().starts}
              setValue={(starts) => set({ ...member(), starts: starts ?? "" })}
            />
          ),
        },
        {
          label: "Notify",
          width: "5rem",
          cell: (member, set, i) => (
            <Switch
              label={`Notify member ${i + 1}`}
              hideLabel
              checked={member().notify}
              setChecked={(notify) => set({ ...member(), notify })}
            />
          ),
        },
      ]}
      hint="Invites are sent to new members."
      error={
        members().some((member) => member.role === "owner") ? undefined : "Keep at least one owner."
      }
      class="max-w-2xl"
    />
  );
}
