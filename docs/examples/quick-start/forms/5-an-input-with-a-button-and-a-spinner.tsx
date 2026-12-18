import { Button, Input, Spinner } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a small text button for what's done with the value, and a spinner beside it while it's done
export default function AnInputWithAButtonAndASpinner() {
  const [code, setCode] = createSignal("SUMMER25"),
    [applying, setApplying] = createSignal(false);
  return (
    <Input
      label="Discount code"
      value={code()}
      setValue={setCode}
      class="max-w-sm"
      suffix={
        <>
          {applying() && <Spinner label="Applying" />}
          <Button
            size="small"
            variant="secondary"
            disabled={applying() || !code()}
            onClick={() => {
              setApplying(true);
              setTimeout(() => setApplying(false), 2000);
            }}
          >
            Apply
          </Button>
        </>
      }
    />
  );
}
