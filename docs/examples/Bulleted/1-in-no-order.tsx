import { Bulleted } from "@dragonwocky/float";

export default function InNoOrder() {
  return (
    <Bulleted>
      {[
        "Invoices are numbered in order, per year.",
        <>
          Amounts are in your <strong>default currency</strong> unless set on the invoice.
        </>,
      ]}
    </Bulleted>
  );
}
