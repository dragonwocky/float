import { Button, CodeEditor, Editor, Icon, Input, Stack } from "@dragonwocky/float";
import { BracesIcon } from "@solar-icons/solid-v2/bold/braces";
import { createSignal } from "solid-js";

export default function Actions() {
  const [code, setCode] = createSignal('{"service":"api","image":"nginx:1.27","port":8080}'),
    [version, setVersion] = createSignal("1.1.1");

  return (
    <Editor
      label="service.json"
      hideLabel
      toolbar={
        <Button
          size="small"
          label="Format"
          onClick={() => setCode(`${JSON.stringify(JSON.parse(code()), null, 2)}\n`)}
        >
          <Icon>
            <BracesIcon />
          </Icon>
        </Button>
      }
      actions={
        <Stack orientation="horizontal" gap="related" align="end" class="w-full">
          <div class="grow">
            <Input
              label="Version"
              hideLabel
              class="w-full font-mono"
              value={version()}
              setValue={setVersion}
            />
          </div>
          <Button variant="accent">Save version</Button>
        </Stack>
      }
    >
      <CodeEditor name="service.json" lang="json" value={code()} setValue={setCode} />
    </Editor>
  );
}
