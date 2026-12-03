import Button from "sparks/Button";
import Input from "sparks/Input";
import Skeleton from "sparks/Skeleton";
import Stack from "sparks/Stack";

export default function Form() {
  return (
    <Skeleton class="max-w-sm">
      <Stack>
        <Input label="Name" value="Stand-in name" />
        <div>
          <Button accent>Save</Button>
        </div>
      </Stack>
    </Skeleton>
  );
}
