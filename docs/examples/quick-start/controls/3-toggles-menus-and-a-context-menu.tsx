import {
  KbdGroup,
  Button,
  ContextMenu,
  ContextMenuItems,
  ContextMenuTrigger,
  ControlGroup,
  Icon,
  isShortcut,
  Kbd,
  Menu,
  MenuGroup,
  MenuItems,
  MenuTrigger,
  mod,
  Separator,
  Stack,
  Surface,
  Text,
  toast,
} from "@dragonwocky/float";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { DownloadMinimalisticIcon } from "@solar-icons/solid-v2/bold/download-minimalistic";
import { MenuDotsIcon } from "@solar-icons/solid-v2/bold/menu-dots";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";
import { ShareIcon } from "@solar-icons/solid-v2/bold/share";
import { TextAlignCenterIcon } from "@solar-icons/solid-v2/bold/text-align-center";
import { TextAlignLeftIcon } from "@solar-icons/solid-v2/bold/text-align-left";
import { TextAlignRightIcon } from "@solar-icons/solid-v2/bold/text-align-right";
import { TextBoldIcon } from "@solar-icons/solid-v2/bold/text-bold";
import { TextItalicIcon } from "@solar-icons/solid-v2/bold/text-italic";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { createSignal, For, onSettled } from "solid-js";

// full class names, so tailwind generates them
const alignments = [
  { value: "left", label: "Align left", icon: TextAlignLeftIcon, class: "text-left" },
  { value: "center", label: "Centre", icon: TextAlignCenterIcon, class: "text-center" },
  { value: "right", label: "Align right", icon: TextAlignRightIcon, class: "text-right" },
];

// the common actions as buttons, joined where they belong together, and the rest in a Menu, as a
// ContextMenu on the page too. each Button's label and shortcut show in its tooltip, and the
// shortcuts are the app's own, checked with isShortcut so they don't clash with float's
export default function TogglesMenusAndAContextMenu() {
  const [bold, setBold] = createSignal(false),
    [italic, setItalic] = createSignal(false),
    [align, setAlign] = createSignal("left"),
    save = () => toast.success("Saved"),
    actions = () => (
      <>
        <MenuGroup label="File">
          <Button shortcut={[mod, "S"]} onClick={save}>
            <Icon>
              <DownloadMinimalisticIcon />
            </Icon>
            Save
          </Button>
          <Button shortcut={["F2"]} onClick={() => {}}>
            <Icon>
              <PenIcon />
            </Icon>
            Rename
          </Button>
          <Button onClick={() => {}}>
            <Icon>
              <CopyIcon />
            </Icon>
            Duplicate
          </Button>
        </MenuGroup>
        <Separator />
        <Button variant="danger" onClick={() => {}}>
          <Icon>
            <TrashBinMinimalisticIcon />
          </Icon>
          Delete
        </Button>
      </>
    );
  onSettled(() => {
    const onKeydown = (event: KeyboardEvent) => {
      if (isShortcut(event, "s", { mod: true })) save();
      else if (isShortcut(event, "b", { mod: true })) setBold((on) => !on);
      else if (isShortcut(event, "i", { mod: true })) setItalic((on) => !on);
      else return;
      event.preventDefault();
    };
    addEventListener("keydown", onKeydown);
    return () => removeEventListener("keydown", onKeydown);
  });
  return (
    <Stack gap="group" class="max-w-xl">
      <Stack orientation="horizontal" justify="between">
        <Stack orientation="horizontal" gap="related">
          <ControlGroup label="Style">
            <Button
              variant="secondary"
              label="Bold"
              shortcut={[mod, "B"]}
              pressed={bold()}
              onClick={() => setBold(!bold())}
            >
              <Icon>
                <TextBoldIcon />
              </Icon>
            </Button>
            <Button
              variant="secondary"
              label="Italic"
              shortcut={[mod, "I"]}
              pressed={italic()}
              onClick={() => setItalic(!italic())}
            >
              <Icon>
                <TextItalicIcon />
              </Icon>
            </Button>
          </ControlGroup>
          <ControlGroup label="Alignment">
            <For each={alignments}>
              {(option) => (
                <Button
                  variant="secondary"
                  label={option.label}
                  pressed={align() === option.value}
                  onClick={() => setAlign(option.value)}
                >
                  <Icon>
                    <option.icon />
                  </Icon>
                </Button>
              )}
            </For>
          </ControlGroup>
        </Stack>
        <Stack orientation="horizontal" gap="related">
          <Button variant="accent">
            <Icon>
              <ShareIcon />
            </Icon>
            Share
          </Button>
          <Menu>
            <MenuTrigger label="More actions">
              <Icon>
                <MenuDotsIcon />
              </Icon>
            </MenuTrigger>
            <MenuItems>{actions()}</MenuItems>
          </Menu>
        </Stack>
      </Stack>
      <ContextMenu>
        <ContextMenuTrigger>
          <Surface pad="loose">
            {/* focusable, so the context menu key opens its menu too */}
            <div tabindex="0">
              <Text
                class={[
                  bold() && "font-semibold",
                  italic() && "italic",
                  alignments.find((option) => option.value === align())!.class,
                ]}
              >
                Right-click the page for the same actions as the menu.
              </Text>
            </div>
          </Surface>
        </ContextMenuTrigger>
        <ContextMenuItems label="Document">{actions()}</ContextMenuItems>
      </ContextMenu>
      <Stack orientation="horizontal" gap="related">
        <Text size="small" tone="muted">
          Try <Kbd>{mod}</Kbd> <Kbd>B</Kbd> for bold, or save with
        </Text>
        <KbdGroup keys={[mod, "S"]} run />
      </Stack>
    </Stack>
  );
}
