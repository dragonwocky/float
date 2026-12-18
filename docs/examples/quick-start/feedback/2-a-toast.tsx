import { Button, toast } from "@dragonwocky/float";

export default function AToast() {
  return (
    <Button variant="secondary" onClick={() => toast.success("Changes saved")}>
      Save
    </Button>
  );
}
