import { Avatar, Table } from "@dragonwocky/sparks";

export default function Labelled() {
  return (
    <Table
      rows={[
        { service: "web", owner: "Ada Lovelace" },
        { service: "api", owner: "Grace Hopper" },
      ]}
      columns={[
        { label: "Service", header: true, cell: (row) => row.service },
        { label: "Owner", cell: (row) => <Avatar name={row.owner} labelled /> },
      ]}
    />
  );
}
