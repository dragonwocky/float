import { Button, Empty } from "@dragonwocky/float";
import FileQuestion from "@lucide/solid/icons/file-question";

export default function NotFound() {
  return (
    <Empty
      icon={<FileQuestion />}
      title="Page not found"
      description="This page was moved or deleted, or the link is wrong."
      actions={
        <Button variant="secondary" href="#">
          Go home
        </Button>
      }
    />
  );
}
