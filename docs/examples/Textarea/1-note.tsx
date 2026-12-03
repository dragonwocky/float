import Textarea from "sparks/Textarea";

export default function Note() {
  return (
    <div class="max-w-md">
      <Textarea label="Release notes" placeholder="What changed, and why" />
    </div>
  );
}
