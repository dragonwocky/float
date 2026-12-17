import { CheckIcon } from "@solar-icons/solid-v2/bold/check";
import { AltArrowDownIcon } from "@solar-icons/solid-v2/linear/alt-arrow-down";
import { AltArrowRightIcon } from "@solar-icons/solid-v2/linear/alt-arrow-right";
import { dynamic } from "@solidjs/web";
import { createUniqueId, Show, useContext } from "solid-js";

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
import Icon from "./Icon";
import InMenu, { InMenuList } from "./InMenu";
import { KbdGroup } from "./Kbd";
import Spinner from "./Spinner";
import Tooltip from "./Tooltip";

// with a label, it's only an icon, named by the label, which its tooltip shows so the two match
export default function Button(
  props: ButtonProps<{
    variant?: ButtonVariant;
    size?: ButtonSize;
    label?: string;
    // makes it a toggle, announced as pressed or not; in a Menu, an item that's ticked or not
    pressed?: boolean;
    // the current of a set, e.g. a page's number, drawn as a pressed one is
    current?: boolean;
    // its keys, shown in a tooltip, e.g. [mod, "K"]
    shortcut?: string[];
    // busy, e.g. while what it started saves: a Spinner over what's in it, which keeps its
    // width, and clicks do nothing, while it keeps focus
    loading?: boolean;
  }>,
) {
  const Button = dynamic(() => ("href" in props ? "a" : "button")),
    tip = createUniqueId(),
    menu = useContext(InMenu),
    item = useContext(InMenuList),
    // in a Menu's list, its shortcut's keys are at its end, as an entry's are, rather than in a
    // tooltip
    tipped = () =>
      props.label !== undefined || (props.shortcut !== undefined && (!item || across())),
    // a toggle among a Menu's items is ticked, rather than pressed
    checkable = () => item && props.pressed !== undefined,
    // among a row of a Menu's items, e.g. a toolbar's
    across = () => item?.orientation === "horizontal",
    // among a Menu's items, and opening a Menu of its own: a submenu's
    submenu = () => item && menu;
  return (
    <>
      <Button
        {...buttonProps(props)}
        // an icon's button is beside a form's fields, e.g. to clear one, and a Menu can be among
        // them, so neither submits it
        type={
          "href" in props ? undefined : (props.type ?? (props.label || item ? "button" : undefined))
        }
        data-bone
        aria-label={props.label}
        aria-pressed={
          props.pressed === undefined || checkable() ? undefined : props.pressed ? "true" : "false"
        }
        aria-checked={checkable() ? (props.pressed ? "true" : "false") : undefined}
        aria-current={props.current ? "page" : undefined}
        aria-keyshortcuts={props.shortcut && ariaKeys(props.shortcut)}
        aria-busy={props.loading ? "true" : undefined}
        aria-disabled={props.loading ? "true" : undefined}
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
            : props.loading
              ? (event: MouseEvent) => event.preventDefault()
              : buttonProps(props).onClick
        }
        class={[
          item
            ? menuItemClass(props.variant === "danger", across())
            : buttonClass(props.variant, props.label !== undefined, props.size),
          menu && "aria-expanded:bg-fl-selected",
          tipped() && interestTrigger,
          props.loading && "relative cursor-default",
          props.class,
        ]}
      >
        {/* hidden, not removed, while it's loading, so it keeps its width */}
        <span class={["contents", props.loading && "invisible"]}>{props.children}</span>
        <Show when={props.loading}>
          <span class="absolute inset-0 flex items-center justify-center">
            <Spinner />
          </span>
        </Show>
        <Show when={submenu()}>
          <Show
            when={across()}
            fallback={
              <AltArrowRightIcon aria-hidden="true" class="ml-auto size-4 shrink-0 text-fl-muted" />
            }
          >
            <AltArrowDownIcon aria-hidden="true" class="size-4 shrink-0 text-fl-muted" />
          </Show>
        </Show>
        <Show when={item && !across() && props.shortcut}>
          {(keys) => (
            // well clear of its label, however wide the menu is
            <KbdGroup keys={keys()} class="ml-auto pl-6" />
          )}
        </Show>
        {/* at its end, as a Select's chosen option's is; held while unticked, so items line up */}
        <Show when={checkable() && !across()}>
          <Icon tone="accent" class={[!props.shortcut && "ml-auto", !props.pressed && "invisible"]}>
            <CheckIcon />
          </Icon>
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
