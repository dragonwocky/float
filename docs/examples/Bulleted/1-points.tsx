import Bulleted from "sparks/Bulleted";

export default function Points() {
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
