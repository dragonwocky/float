import { Button, Empty } from "@dragonwocky/float";
import { FileQuestionMarkIcon } from "@solar-icons/solid-v2/bold/file-question-mark";

export default function AWholePage() {
  return (
    <Empty
      icon={<FileQuestionMarkIcon />}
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
