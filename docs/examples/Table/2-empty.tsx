import { Table } from "@dragonwocky/float";

export default function Empty() {
  return (
    <Table
      rows={[] as { branch: string }[]}
      empty="No deployments yet."
      columns={[{ label: "Branch", header: true, cell: (deploy) => deploy.branch }]}
    />
  );
}
