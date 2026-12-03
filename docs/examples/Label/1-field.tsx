import Label from "sparks/Label";

// for a control that doesn't include one; Input, Select and Textarea do
export default function Field() {
  return (
    <div class="max-w-xs">
      <Label for="volume">Volume</Label>
      <input id="volume" type="range" class="w-full" />
    </div>
  );
}
