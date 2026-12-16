import { Input, TableEditor } from "@dragonwocky/float";

type Domain = { host: string };

// locked while the plan doesn't include custom domains
export default function Disabled() {
  return (
    <TableEditor
      label="Domains"
      rows={[{ host: "example.com" }]}
      setRows={() => {}}
      blank={() => ({ host: "" })}
      columns={[
        {
          label: "Domain",
          cell: (domain: () => Domain, set, i) => (
            <Input
              label={`Domain ${i + 1}`}
              hideLabel
              value={domain().host}
              setValue={(host) => set({ host })}
            />
          ),
        },
      ]}
      add="Add domain"
      hint="Custom domains are on the Pro plan."
      disabled
      class="max-w-md"
    />
  );
}
