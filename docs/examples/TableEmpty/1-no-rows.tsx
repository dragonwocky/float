import { Button, Heading, Stack, Table, TableEmpty, Text } from "@dragonwocky/float";

// laid out by you, across every column: here why it's empty, and a way to add the first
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
        <Stack align="start">
          <Stack gap="related">
            <Heading level={3}>No deployments yet</Heading>
            <Text tone="muted">Each push to a branch deploys it, and shows here.</Text>
          </Stack>
          <Button variant="secondary">Deploy main</Button>
        </Stack>
      </TableEmpty>
    </Table>
  );
}
