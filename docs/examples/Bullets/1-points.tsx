import { Bullets } from "@dragonwocky/sparks";

export default function Points() {
  return (
    <Bullets>
      {[
        "Invoices are numbered in order, per year.",
        <>
          Amounts are in your <strong>default currency</strong> unless set on the invoice.
        </>,
      ]}
    </Bullets>
  );
}
