import {
  Button,
  Dialog,
  FileDrop,
  Icon,
  Input,
  ListEditor,
  ListRow,
  Menu,
  MenuItems,
  MenuTrigger,
  Textarea,
} from "@dragonwocky/float";
import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { GalleryIcon } from "@solar-icons/solid-v2/bold/gallery";
import { ParagraphIcon } from "@solar-icons/solid-v2/bold/paragraph";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { createMemo, createSignal, Match, onCleanup, Show, Switch } from "solid-js";

// blocks of different kinds, each its own shape, which only the app knows
type Block =
  | { id: string; kind: "text"; text: string }
  | { id: string; kind: "image"; file?: File; alt: string };

// a block of one kind, for its own fields
const ofKind = <K extends Block["kind"]>(block: Block, kind: K) =>
  block.kind === kind ? (block as Extract<Block, { kind: K }>) : undefined;

const kinds = {
  text: { label: "Text", icon: () => <ParagraphIcon /> },
  image: { label: "Image", icon: () => <GalleryIcon /> },
};

// each block is edited in a Dialog, opened by its row, or by its header's menu for a new one,
// which is only added once it's saved
export default function BlocksEditedInADialog() {
  const [blocks, setBlocks] = createSignal<Block[]>([
      { id: "1", kind: "text", text: "Welcome to the spring issue." },
      { id: "2", kind: "image", alt: "Blossom on a branch" },
    ]),
    // the one being edited, a copy, so cancelling leaves the list as it was
    [editing, setEditing] = createSignal<Block>(),
    saved = (block: Block) => blocks().some((one) => one.id === block.id),
    save = (block: Block) =>
      setBlocks((all) =>
        saved(block) ? all.map((one) => (one.id === block.id ? block : one)) : [...all, block],
      );
  return (
    <>
      <ListEditor
        label="Blocks"
        items={blocks()}
        setItems={setBlocks}
        key={(block) => block.id}
        // a menu of kinds, each starting a block of its own shape
        actions={
          <Menu>
            <MenuTrigger size="small">
              <Icon>
                <AddIcon />
              </Icon>
              Add block
            </MenuTrigger>
            <MenuItems>
              <Button
                onClick={() => setEditing({ id: crypto.randomUUID(), kind: "text", text: "" })}
              >
                <Icon>{kinds.text.icon()}</Icon>
                {kinds.text.label}
              </Button>
              <Button
                onClick={() => setEditing({ id: crypto.randomUUID(), kind: "image", alt: "" })}
              >
                <Icon>{kinds.image.icon()}</Icon>
                {kinds.image.label}
              </Button>
            </MenuItems>
          </Menu>
        }
        class="max-w-md"
      >
        {(block) => (
          <ListRow
            // an image's own, once it's chosen; its kind's otherwise
            icon={
              <Show when={ofKind(block(), "image")?.file} fallback={kinds[block().kind].icon()}>
                {(file) => {
                  // a new address as the image is changed, the last one freed
                  const src = createMemo<string>((last) => {
                    if (last) URL.revokeObjectURL(last);
                    return URL.createObjectURL(file());
                  });
                  onCleanup(() => URL.revokeObjectURL(src()));
                  return <img src={src()} alt="" class="rounded-xs object-cover" />;
                }}
              </Show>
            }
            meta={kinds[block().kind].label}
            onClick={() => setEditing({ ...block() })}
          >
            {(() => {
              const one = block();
              return one.kind === "text" ? one.text : one.alt;
            })()}
          </ListRow>
        )}
      </ListEditor>
      <Show when={editing()}>
        {(block) => (
          <Dialog
            open
            title={`${saved(block()) ? "Edit" : "Add"} ${kinds[block().kind].label.toLowerCase()}`}
            onClose={() => setEditing()}
            onSubmit={() => {
              save(block());
              return true;
            }}
            actions={
              <>
                <Show when={saved(block())}>
                  <Button
                    variant="danger"
                    label="Remove block"
                    onClick={() => {
                      setBlocks((all) => all.filter((one) => one.id !== block().id));
                      setEditing();
                    }}
                    class="mr-auto"
                  >
                    <Icon>
                      <TrashBinMinimalisticIcon />
                    </Icon>
                  </Button>
                </Show>
                <Button type="reset">Cancel</Button>
                <Button variant="accent" type="submit">
                  Save
                </Button>
              </>
            }
          >
            {/* each kind's own fields */}
            <Switch>
              <Match when={ofKind(block(), "text")}>
                {(text) => (
                  <Textarea
                    label="Text"
                    required
                    value={text().text}
                    setValue={(value) => setEditing({ ...text(), text: value })}
                  />
                )}
              </Match>
              <Match when={ofKind(block(), "image")}>
                {(image) => (
                  <>
                    <FileDrop
                      label="Image"
                      accept="image/*"
                      files={image().file ? [image().file!] : []}
                      setFiles={([file]) => setEditing({ ...image(), file })}
                    />
                    <Input
                      label="Alt text"
                      hint="What it shows, for those who can't see it."
                      required
                      value={image().alt}
                      setValue={(alt) => setEditing({ ...image(), alt })}
                    />
                  </>
                )}
              </Match>
            </Switch>
          </Dialog>
        )}
      </Show>
    </>
  );
}
