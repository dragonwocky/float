import { Button, Menu, MenuItems, MenuTrigger, Separator } from "@dragonwocky/float";

export default function AMenu() {
  return (
    <Menu>
      <MenuTrigger variant="secondary">Actions</MenuTrigger>
      <MenuItems>
        <Button onClick={() => {}}>Rename</Button>
        <Button onClick={() => {}}>Duplicate</Button>
        <Separator />
        <Button variant="danger" onClick={() => {}}>
          Delete
        </Button>
      </MenuItems>
    </Menu>
  );
}
