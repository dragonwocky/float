import { Button, Empty, Table, TableEmpty } from "@dragonwocky/float";

// across every column
export default function NoRows() {
  return (
    <Table
      rows={[] as { branch: string }[]}
      columns={[
        { label: "Branch", header: true, cell: (deploy) => deploy.branch },
        { label: "Status", cell: () => "" },
      ]}
    >
      <TableEmpty>
        <Empty
          title="No deployments yet"
          description="Each push to a branch deploys it, and shows here."
          actions={<Button variant="secondary">Deploy main</Button>}
        />
      </TableEmpty>
    </Table>
  );
}
