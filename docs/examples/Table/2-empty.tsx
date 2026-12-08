import { Table } from "@dragonwocky/sparks";

export default function Empty() {
  return (
    <Table
      rows={[] as { branch: string }[]}
      empty="No deployments yet."
      columns={[{ label: "Branch", header: true, cell: (deploy) => deploy.branch }]}
    />
  );
}
