import { Checkbox, Table } from "@dragonwocky/float";
import { createSignal } from "solid-js";

const invoices = [
  { id: "INV-104", client: "Northwind", amount: 1200 },
  { id: "INV-105", client: "Contoso", amount: 860 },
  { id: "INV-106", client: "Fabrikam", amount: 2450 },
];

const money = (amount: number) => `$${amount.toLocaleString("en-US")}`;

// a column of checkboxes, headed by one that selects every row; amounts on the right, totalled
export default function SelectionAndTotals() {
  const [selected, setSelected] = createSignal(new Set<string>()),
    toggle = (id: string, on: boolean) =>
      setSelected((now) => {
        const next = new Set(now);
        if (on) next.add(id);
        else next.delete(id);
        return next;
      });
  return (
    <Table
      rows={invoices}
      caption={`${selected().size} of ${invoices.length} selected`}
      columns={[
        {
          label: "Select",
          heading: (
            <Checkbox
              label="Select all"
              hideLabel
              checked={selected().size === invoices.length}
              mixed={selected().size > 0 && selected().size < invoices.length}
              setChecked={(on) =>
                setSelected(new Set(on ? invoices.map((invoice) => invoice.id) : []))
              }
            />
          ),
          cell: (invoice) => (
            <Checkbox
              label={`Select ${invoice.id}`}
              hideLabel
              checked={selected().has(invoice.id)}
              setChecked={(on) => toggle(invoice.id, on)}
            />
          ),
        },
        { label: "Invoice", header: true, class: "font-mono", cell: (invoice) => invoice.id },
        { label: "Client", cell: (invoice) => invoice.client, footer: "Total" },
        {
          label: "Amount",
          align: "end",
          class: "tabular-nums",
          cell: (invoice) => money(invoice.amount),
          footer: money(invoices.reduce((sum, invoice) => sum + invoice.amount, 0)),
        },
      ]}
    />
  );
}
