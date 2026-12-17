import { Button, toast } from "@dragonwocky/float";

// with no close button, while something's under way; closed by what the call returns once it's
// done, then followed by what happened
export default function NotDismissable() {
  return (
    <Button
      variant="secondary"
      onClick={() => {
        const close = toast.info("Uploading 3 files…", { dismissable: false });
        setTimeout(() => {
          close();
          toast.success("3 files uploaded.");
        }, 2000);
      }}
    >
      Upload
    </Button>
  );
}
