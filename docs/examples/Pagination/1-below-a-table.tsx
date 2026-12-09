import { Pagination, Stack, Table } from "@dragonwocky/float";
import { createSignal } from "solid-js";

const releases = Array.from({ length: 42 }, (_, i) => ({ version: `1.${42 - i}.0` })),
  perPage = 5;

export default function BelowATable() {
  const [page, setPage] = createSignal(1);
  return (
    <Stack gap="related">
      <Table
        rows={releases.slice((page() - 1) * perPage, page() * perPage)}
        minRows={perPage}
        columns={[
          { label: "Version", header: true, class: "font-mono", cell: (row) => row.version },
        ]}
      />
      <Pagination
        label="Release pages"
        page={page()}
        pages={Math.ceil(releases.length / perPage)}
        setPage={setPage}
      />
    </Stack>
  );
}
