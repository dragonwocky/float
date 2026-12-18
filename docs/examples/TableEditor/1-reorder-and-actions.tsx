import { Button, Icon, Input, TableEditor } from "@dragonwocky/float";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { createSignal } from "solid-js";

type Item = { description: string; quantity: string; price: string };

export default function ReorderAndActions() {
  const [items, setItems] = createSignal<Item[]>([
    { description: "Design review", quantity: "2", price: "150" },
    { description: "Hosting", quantity: "1", price: "40" },
  ]);
  return (
    <TableEditor
      label="Items"
      rows={items()}
      setRows={setItems}
      columns={[
        {
          label: "Description",
          cell: (item, set, i) => (
            <Input
              label={`Description of item ${i + 1}`}
              hideLabel
              required
              placeholder="Add an item"
              value={item().description}
              setValue={(description) => set({ ...item(), description })}
            />
          ),
        },
        {
          label: "Qty",
          width: "5rem",
          cell: (item, set, i) => (
            <Input
              label={`Quantity of item ${i + 1}`}
              hideLabel
              type="number"
              min="1"
              value={item().quantity}
              setValue={(quantity) => set({ ...item(), quantity })}
            />
          ),
        },
        {
          label: "Price",
          width: "7rem",
          cell: (item, set, i) => (
            <Input
              label={`Price of item ${i + 1}`}
              hideLabel
              type="number"
              min="0"
              step="0.01"
              prefix="$"
              placeholder="0.00"
              value={item().price}
              setValue={(price) => set({ ...item(), price })}
            />
          ),
        },
      ]}
      reorder
      rowActions={(item, i) => (
        <>
          <Button
            size="small"
            label={`Duplicate item ${i + 1}`}
            onClick={() => setItems([...items(), item()])}
          >
            <Icon>
              <CopyIcon />
            </Icon>
          </Button>
          <Button
            size="small"
            variant="danger"
            label={`Remove item ${i + 1}`}
            onClick={() => setItems(items().filter((one) => one !== item()))}
          >
            <Icon>
              <TrashBinMinimalisticIcon />
            </Icon>
          </Button>
        </>
      )}
      bulk={(selected, clear) => (
        <Button
          onClick={() => {
            setItems(items().filter((_, i) => !selected.includes(i)));
            clear();
          }}
        >
          Remove
        </Button>
      )}
      class="max-w-xl"
    />
  );
}
