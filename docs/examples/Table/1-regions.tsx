import Badge from "sparks/Badge";
import Table from "sparks/Table";

const regions = [
  { name: "Sydney", code: "syd", latency: 12, status: "Running" },
  { name: "Singapore", code: "sin", latency: 94, status: "Running" },
  { name: "Frankfurt", code: "fra", latency: 288, status: "Degraded" },
  { name: "Virginia", code: "iad", latency: 201, status: "Running" },
];

export default function Regions() {
  return (
    <Table
      class="max-h-48"
      rows={regions}
      columns={[
        {
          label: "Region",
          header: true,
          cell: (region) => region.name,
          sort: (a, b) => a.name.localeCompare(b.name),
        },
        { label: "Code", class: "font-mono", cell: (region) => region.code },
        {
          label: "Latency",
          class: "tabular-nums",
          cell: (region) => `${region.latency} ms`,
          sort: (a, b) => a.latency - b.latency,
        },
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
