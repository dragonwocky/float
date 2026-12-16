import Check from "@lucide/solid/icons/check";
import ChevronRight from "@lucide/solid/icons/chevron-right";
import { dynamic } from "@solidjs/web";
import { createUniqueId, For, Show, useContext } from "solid-js";

import { ariaKeys } from "../shortcuts";
import {
  buttonClass,
  buttonProps,
  menuItemClass,
  interestTrigger,
  type ButtonProps,
  type ButtonSize,
  type ButtonVariant,
} from "../styles";
import InMenu, { InMenuList } from "./InMenu";
import Kbd from "./Kbd";
import Tooltip from "./Tooltip";

// with a label, it's only an icon, named by the label, which its tooltip shows so the two match
export default function Button(
  props: ButtonProps<{
    variant?: ButtonVariant;
    size?: ButtonSize;
    label?: string;
    // makes it a toggle, announced as pressed or not; in a Menu, an item that's ticked or not
    pressed?: boolean;
    // its keys, shown in a tooltip, e.g. [mod, "K"]
    shortcut?: string[];
  }>,
) {
  const Button = dynamic(() => ("href" in props ? "a" : "button")),
    tip = createUniqueId(),
    menu = useContext(InMenu),
    item = useContext(InMenuList),
    // in a Menu's list, its shortcut's keys are at its end, as an entry's are, rather than in a
    // tooltip
    tipped = () => props.label !== undefined || (props.shortcut !== undefined && !item),
    // a toggle among a Menu's items is ticked, rather than pressed
    checkable = () => item && props.pressed !== undefined,
    // among a Menu's items, and opening a Menu of its own: a submenu's
    submenu = () => item && menu;
  return (
    <>
      <Button
        {...buttonProps(props)}
        // an icon's button is beside a form's fields, e.g. to clear one, so it doesn't submit it
        type={"href" in props ? undefined : (props.type ?? (props.label ? "button" : undefined))}
        data-bone
        aria-label={props.label}
        aria-pressed={
          props.pressed === undefined || checkable() ? undefined : props.pressed ? "true" : "false"
        }
        aria-checked={checkable() ? (props.pressed ? "true" : "false") : undefined}
        aria-keyshortcuts={props.shortcut && ariaKeys(props.shortcut)}
        interestfor={tipped() ? tip : undefined}
        // in a Menu, it's what opens it
        {...menu}
        // among a Menu's items, it's one: hover and focus are one item, and a click closes it
        role={checkable() ? "menuitemcheckbox" : item?.role}
        onPointerMove={
          item ? (event: PointerEvent) => (event.currentTarget as HTMLElement).focus() : undefined
        }
        onClick={
          item && !submenu()
            ? (event: MouseEvent) => {
                item.close();
                const onClick = buttonProps(props).onClick;
                if (typeof onClick === "function") (onClick as (event: MouseEvent) => void)(event);
              }
            : buttonProps(props).onClick
        }
        class={[
          item
            ? menuItemClass(props.variant === "danger")
            : buttonClass(props.variant, props.label !== undefined, props.size),
          menu && "aria-expanded:bg-fl-selected",
          tipped() && interestTrigger,
          props.class,
        ]}
      >
        {/* in a slot of its own, so ticked or not, its text stays put */}
        <Show when={checkable()}>
          <span class="flex size-4 shrink-0 items-center justify-center">
            <Show when={props.pressed}>
              <Check aria-hidden="true" class="size-4" />
            </Show>
          </span>
        </Show>
        {props.children}
        <Show when={submenu()}>
          <ChevronRight aria-hidden="true" class="ml-auto size-4 shrink-0 text-fl-muted" />
        </Show>
        <Show when={item && props.shortcut}>
          {(keys) => (
            <span class="ml-auto flex gap-1">
              <For each={keys()}>{(key) => <Kbd>{key}</Kbd>}</For>
            </span>
          )}
        </Show>
      </Button>
      <Show when={tipped()}>
        <Tooltip id={tip} shortcut={props.shortcut}>
          {props.label}
        </Tooltip>
      </Show>
    </>
  );
}

export { type ButtonProps, type ButtonSize, type ButtonVariant };
