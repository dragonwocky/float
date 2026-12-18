import {
  AspectRatio,
  Avatar,
  AvatarGroup,
  Button,
  Dialog,
  hint,
  Icon,
  Input,
  Menu,
  MenuItems,
  MenuTrigger,
  Modal,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  Stack,
  Surface,
  Text,
  toast,
  Tooltip,
} from "@dragonwocky/float";
import { EyeIcon } from "@solar-icons/solid-v2/bold/eye";
import { LinkIcon } from "@solar-icons/solid-v2/bold/link";
import { MenuDotsIcon } from "@solar-icons/solid-v2/bold/menu-dots";
import { RefreshIcon } from "@solar-icons/solid-v2/bold/refresh";
import { createSignal, createUniqueId } from "solid-js";

import ada from "../../ada-lovelace.jpg";

// each overlay for what it's for: a Tooltip names, a Popover holds a little now and then, a Menu
// lists commands, a Dialog asks for a short form, and a Modal holds attention until it's closed
export default function EachOverlayFromACard() {
  const [name, setName] = createSignal("Launch plan"),
    [access, setAccess] = createSignal("view"),
    [renaming, setRenaming] = createSignal(false),
    [draft, setDraft] = createSignal(""),
    [previewing, setPreviewing] = createSignal(false),
    synced = createUniqueId();
  return (
    <Surface
      title={name()}
      description={
        <>
          <span role="img" aria-label="Synced a minute ago" {...hint(synced)} class="inline-flex">
            <Icon tone="muted">
              <RefreshIcon />
            </Icon>
          </span>
          <Tooltip id={synced}>Synced a minute ago</Tooltip>
        </>
      }
      actions={
        <>
          <Button size="small" label="Preview" onClick={() => setPreviewing(true)}>
            <Icon>
              <EyeIcon />
            </Icon>
          </Button>
          <Popover>
            <PopoverTrigger size="small" variant="secondary">
              Share
            </PopoverTrigger>
            <PopoverContent label="Share" class="w-72">
              <Stack gap="group">
                <Select
                  label="Anyone with the link can"
                  value={access()}
                  setValue={setAccess}
                  options={[
                    { value: "view", label: "View" },
                    { value: "comment", label: "Comment" },
                    { value: "edit", label: "Edit" },
                  ]}
                />
                <Button
                  variant="accent"
                  onClick={() => toast.success("Link copied", { duration: 4000 })}
                >
                  <Icon>
                    <LinkIcon />
                  </Icon>
                  Copy link
                </Button>
              </Stack>
            </PopoverContent>
          </Popover>
          <Menu>
            <MenuTrigger size="small" label="More actions">
              <Icon>
                <MenuDotsIcon />
              </Icon>
            </MenuTrigger>
            <MenuItems>
              <Button onClick={() => (setDraft(name()), setRenaming(true))}>Rename</Button>
              <Button onClick={() => {}}>Make a copy</Button>
            </MenuItems>
          </Menu>
        </>
      }
      pad="normal"
      class="max-w-lg"
    >
      <Stack orientation="horizontal" gap="related">
        <AvatarGroup label="Shared with Ada and Grace">
          <Avatar name="Ada Lovelace" picture={ada} />
          <Avatar name="Grace Hopper" />
        </AvatarGroup>
        <Text tone="muted">Anyone with the link can {access()}.</Text>
      </Stack>
      <Dialog
        open={renaming()}
        title="Rename document"
        onClose={() => setRenaming(false)}
        onSubmit={() => (setName(draft()), true)}
        actions={
          <>
            <Button type="reset">Cancel</Button>
            <Button variant="accent" type="submit">
              Rename
            </Button>
          </>
        }
      >
        <Input label="Name" value={draft()} setValue={setDraft} />
      </Dialog>
      <Modal
        open={previewing()}
        label={`Preview of ${name()}`}
        onClose={() => setPreviewing(false)}
        class="w-full max-w-xl"
      >
        <AspectRatio ratio={4 / 3}>
          <img src={ada} alt={`The first page of ${name()}`} />
        </AspectRatio>
      </Modal>
    </Surface>
  );
}
