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
    /**
     * `accent` for the main action of a view, `secondary` for others that stand out, `ghost` for
     * the rest, and `danger` for one that destroys something.
     * @default "ghost"
     */
    variant?: ButtonVariant;
    /**
     * 28px tall rather than 40px, over the 24px minimum target, for tight spots, e.g. in a field or
     * a table's row.
     */
    size?: ButtonSize;
    /**
     * Makes it only an icon, its children, named by this, e.g. "Delete", which its tooltip shows.
     */
    label?: string;
    /** More about it, shown in a tooltip, e.g. "Last saved at 10:42". It keeps its own name. */
    tooltip?: string;
    /** Makes it a toggle, announced as pressed or not. */
    pressed?: boolean;
    /** The current of a set, e.g. a page's number, drawn as a pressed one is. */
    current?: boolean;
    /** Its keys, shown in a tooltip and set as `aria-keyshortcuts`, e.g. `[mod, "K"]`. */
    shortcut?: string[];
    /**
     * Busy, e.g. while what it started saves: a Spinner over what's in it, which keeps its width,
     * read out as busy, and clicks do nothing while it keeps focus.
     */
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
      props.label !== undefined
      || props.tooltip !== undefined
      || (props.shortcut !== undefined && (!item || across())),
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
        aria-describedby={props.tooltip === undefined ? undefined : tip}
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
          {props.tooltip ?? props.label}
        </Tooltip>
      </Show>
    </>
  );
}

export { type ButtonProps, type ButtonSize, type ButtonVariant };
