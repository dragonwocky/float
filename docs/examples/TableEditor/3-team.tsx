import { createSignal } from "solid-js";
import Input from "sparks/Input";
import Select from "sparks/Select";
import Switch from "sparks/Switch";
import TableEditor from "sparks/TableEditor";

type Member = { email: string; role: string; starts: string; notify: boolean };

const roles = [
  { value: "owner", label: "Owner" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
];

export default function Team() {
  const [members, setMembers] = createSignal<Member[]>([
    { email: "ada@example.com", role: "owner", starts: "2026-01-12", notify: true },
    { email: "lin@example.com", role: "editor", starts: "2026-03-02", notify: false },
  ]);
  return (
    <TableEditor
      label="Team"
      rows={members()}
      setRows={setMembers}
      blank={() => ({ email: "", role: "viewer", starts: "", notify: true })}
      columns="minmax(0, 1fr) 8rem 10rem 5rem"
      headings={["Email", "Role", "Starts", "Notify"]}
      add="Add member"
      class="max-w-2xl"
    >
      {(member, set, i) => (
        <>
          <Input
            label={`Email of member ${i + 1}`}
            hideLabel
            type="email"
            required
            placeholder="name@example.com"
            value={member().email}
            setValue={(email) => set({ ...member(), email })}
          />
          <Select
            label={`Role of member ${i + 1}`}
            hideLabel
            options={roles}
            value={member().role}
            setValue={(role) => set({ ...member(), role })}
          />
          <Input
            label={`Start date of member ${i + 1}`}
            hideLabel
            type="date"
            value={member().starts}
            setValue={(starts) => set({ ...member(), starts })}
          />
          <Switch
            label={`Notify member ${i + 1}`}
            hideLabel
            checked={member().notify}
            setChecked={(notify) => set({ ...member(), notify })}
          />
        </>
      )}
    </TableEditor>
  );
}
