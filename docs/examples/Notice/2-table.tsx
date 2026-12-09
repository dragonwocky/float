import { Notice, Stack, Table } from "@dragonwocky/float";

const rows = [
  { version: "1.0.0", space: "staging", machine: "ember-7" },
  { version: "1.1.0", space: "production", machine: "willow-3" },
];

export default function TableNotice() {
  return (
    <Stack class="max-w-xl">
      <Notice tone="warning" title="postgres runs at 2 versions" bleed>
        <Table
          rows={rows}
          columns={[
            { label: "Version", header: true, cell: (row) => row.version },
            { label: "Running on", cell: (row) => `${row.space} on ${row.machine}` },
          ]}
        />
      </Notice>
    </Stack>
  );
}
