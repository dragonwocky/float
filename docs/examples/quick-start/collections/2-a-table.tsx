import { Badge, Table } from "@dragonwocky/float";

const regions = [
  { name: "Sydney", status: "Running" },
  { name: "Frankfurt", status: "Degraded" },
];

export default function ATable() {
  return (
    <Table
      rows={regions}
      columns={[
        { label: "Region", header: true, cell: (region) => region.name },
        {
          label: "Status",
          cell: (region) => (
            <Badge tone={region.status === "Running" ? "success" : "warning"}>
              {region.status}
            </Badge>
          ),
        },
      ]}
    />
  );
}
