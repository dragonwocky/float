import { inputClass } from "sparks/Input";
import Label from "sparks/Label";

export default function Field() {
  return (
    <div class="max-w-xs">
      <Label for="colour">Favourite colour</Label>
      <input id="colour" type="color" class={[inputClass(), "h-8 p-1"]} />
    </div>
  );
}
