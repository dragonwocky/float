import { Button, Icon, Menu, MenuItems, MenuTrigger, Separator } from "@dragonwocky/float";
import { TextAlignCenterIcon } from "@solar-icons/solid-v2/bold/text-align-center";
import { TextAlignLeftIcon } from "@solar-icons/solid-v2/bold/text-align-left";
import { TextAlignRightIcon } from "@solar-icons/solid-v2/bold/text-align-right";
import { TextCrossIcon } from "@solar-icons/solid-v2/bold/text-cross";
import { TextItalicIcon } from "@solar-icons/solid-v2/bold/text-italic";
import { TextSquareIcon } from "@solar-icons/solid-v2/bold/text-square";
import { TextUnderlineIcon } from "@solar-icons/solid-v2/bold/text-underline";
import { createSignal, For } from "solid-js";

// a row of toggles, e.g. text formatting: ticked ones are filled, and each is named in its tooltip
export default function ARowOfToggles() {
  const [styles, setStyles] = createSignal(["Italic", "Strikethrough"]),
    [align, setAlign] = createSignal("Left"),
    toggle = (style: string) =>
      setStyles((now) => (now.includes(style) ? now.filter((s) => s !== style) : [...now, style]));
  return (
    <Menu>
      <MenuTrigger label="Format">
        <Icon>
          <TextSquareIcon />
        </Icon>
      </MenuTrigger>
      <MenuItems orientation="horizontal">
        <For
          each={[
            { label: "Italic", icon: TextItalicIcon },
            { label: "Underline", icon: TextUnderlineIcon },
            { label: "Strikethrough", icon: TextCrossIcon },
          ]}
        >
          {(style) => (
            <Button
              label={style.label}
              pressed={styles().includes(style.label)}
              onClick={() => toggle(style.label)}
            >
              <Icon>
                <style.icon />
              </Icon>
            </Button>
          )}
        </For>
        <Separator />
        <For
          each={[
            { label: "Left", icon: TextAlignLeftIcon },
            { label: "Centre", icon: TextAlignCenterIcon },
            { label: "Right", icon: TextAlignRightIcon },
          ]}
        >
          {(side) => (
            <Button
              label={`Align ${side.label.toLowerCase()}`}
              pressed={align() === side.label}
              onClick={() => setAlign(side.label)}
            >
              <Icon>
                <side.icon />
              </Icon>
            </Button>
          )}
        </For>
      </MenuItems>
    </Menu>
  );
}
