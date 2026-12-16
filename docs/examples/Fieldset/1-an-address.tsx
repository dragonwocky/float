import { Fieldset, Input, Stack } from "@dragonwocky/float";

// the parts of one answer, under one name
export default function AnAddress() {
  return (
    <Fieldset label="Billing address" hint="As it appears on your invoices." class="max-w-md">
      <Stack gap="group">
        <Input label="Street" value="12 Harbour St" />
        <Stack orientation="horizontal" wrap={false}>
          <Input label="City" value="Sydney" class="grow" />
          <Input label="Postcode" value="2000" class="w-28" />
        </Stack>
      </Stack>
    </Fieldset>
  );
}
