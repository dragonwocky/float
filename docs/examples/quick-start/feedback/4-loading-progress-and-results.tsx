import {
  Badge,
  Button,
  FileDrop,
  List,
  ListRow,
  Meter,
  Notice,
  Progress,
  Skeleton,
  Spinner,
  Stack,
  Surface,
  toast,
} from "@dragonwocky/float";
import { DocumentIcon } from "@solar-icons/solid-v2/bold/document";
import { createSignal, For, onCleanup, onSettled, Show } from "solid-js";

const quota = 10;

// each kind of feedback for its own wait: a Skeleton while the list loads, a Spinner for a short
// unknown one, Progress for an upload whose size is known, a toast once it's done, and a Notice
// for what stays true, e.g. a nearly full quota, which a Meter measures
export default function LoadingProgressAndResults() {
  const [loaded, setLoaded] = createSignal(false),
    [stored, setStored] = createSignal(["Brief.pdf", "Budget.xlsx"]),
    [files, setFiles] = createSignal<File[]>([]),
    [sent, setSent] = createSignal<number>(),
    [checking, setChecking] = createSignal(false);
  let timer: ReturnType<typeof setInterval> | undefined;
  onSettled(() => {
    const loading = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(loading);
  });
  onCleanup(() => clearInterval(timer));
  // a stand-in for an upload's progress events, then a short check of the file
  const upload = () => {
    const names = files().map((file) => file.name);
    setFiles([]);
    setSent(0);
    timer = setInterval(() => {
      const next = Math.min(100, (sent() ?? 0) + Math.ceil(Math.random() * 12));
      setSent(next);
      if (next < 100) return;
      clearInterval(timer);
      setSent(undefined);
      setChecking(true);
      setTimeout(() => {
        setChecking(false);
        setStored((now) => [...now, ...names]);
        toast.success(
          names.length === 1 ? `${names[0]} uploaded` : `${names.length} files uploaded`,
          {
            duration: 4000,
          },
        );
      }, 1000);
    }, 150);
  };
  return (
    <Surface title="Files" pad="normal" class="max-w-lg">
      <Stack gap="group">
        <Show when={stored().length >= quota - 2}>
          <Notice tone="warning" title="Almost out of room">
            Delete old files, or upgrade for more.
          </Notice>
        </Show>
        <Meter
          label="Storage"
          value={stored().length}
          max={quota}
          low={quota * 0.6}
          high={quota * 0.8}
          optimum={0}
          format={(count) => `${count} of ${quota} files`}
        />
        <Show
          when={sent() !== undefined}
          fallback={
            <Stack>
              <FileDrop
                label="Upload"
                hideLabel
                variant="compact"
                multiple
                files={files()}
                setFiles={setFiles}
              />
              <Show when={files().length}>
                <Button variant="accent" onClick={upload} class="self-end">
                  Upload {files().length === 1 ? "1 file" : `${files().length} files`}
                </Button>
              </Show>
            </Stack>
          }
        >
          <Progress label="Uploading" value={sent()!} />
        </Show>
        {/* drawn as its own skeleton until it's loaded, the size of what replaces it */}
        <Show
          when={loaded()}
          fallback={
            <Skeleton>
              <List>
                <ListRow icon={<DocumentIcon />}>Loading</ListRow>
                <ListRow icon={<DocumentIcon />}>Loading</ListRow>
              </List>
            </Skeleton>
          }
        >
          <List>
            <For each={stored()}>
              {(name) => (
                <ListRow
                  icon={<DocumentIcon />}
                  meta={<Badge>{name.split(".").at(-1)!.toUpperCase()}</Badge>}
                >
                  {name}
                </ListRow>
              )}
            </For>
            <Show when={checking()}>
              <ListRow icon={<Spinner label="" />} meta="Checking">
                New files
              </ListRow>
            </Show>
          </List>
        </Show>
      </Stack>
    </Surface>
  );
}
