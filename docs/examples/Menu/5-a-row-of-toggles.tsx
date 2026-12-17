import { Button, Icon, Menu, MenuItems, MenuTrigger, Separator } from "@dragonwocky/float";
import Italic from "@lucide/solid/icons/italic";
import Strikethrough from "@lucide/solid/icons/strikethrough";
import AlignCenter from "@lucide/solid/icons/text-align-center";
import AlignEnd from "@lucide/solid/icons/text-align-end";
import AlignStart from "@lucide/solid/icons/text-align-start";
import Type from "@lucide/solid/icons/type";
import Underline from "@lucide/solid/icons/underline";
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
          <Type />
        </Icon>
      </MenuTrigger>
      <MenuItems orientation="horizontal">
        <For
          each={[
            { label: "Italic", icon: Italic },
            { label: "Underline", icon: Underline },
            { label: "Strikethrough", icon: Strikethrough },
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
            { label: "Left", icon: AlignStart },
            { label: "Centre", icon: AlignCenter },
            { label: "Right", icon: AlignEnd },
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
