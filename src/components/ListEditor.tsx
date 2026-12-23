import type { JSX } from "@solidjs/web";
import { For, Show, type Accessor } from "solid-js";

import FieldGroup from "../group";
import { useLocale } from "../locale";
import { createInlineForm, createReorder } from "../rows";
import { bareFields, tableClass } from "../styles";
import type { Class } from "../types";
import { type FieldProps } from "./Field";
import { useTableFrame } from "./InFrame";
import InListEditor from "./InListEditor";
import { ListEmpty } from "./List";
import ScrollArea from "./ScrollArea";

// a List whose rows can be moved, dragged by a handle or with its arrow keys, with actions in its header; a
// field, named by its label. What's in each item, and adding, editing and removing them, are the
// app's, with its actions, its rows or its form as the last row
export default function ListEditor<T>(
  props: FieldProps & {
    /** The items, in order. */
    items: T[];
    /** Called with them in their new order as one's moved. */
    setItems: (items: T[]) => void;
    /**
     * What tells an item apart, e.g. its id, so its row is kept as it's moved or the items change;
     * the item itself without it.
     */
    key?: (item: T) => unknown;
    /**
     * A ListRow for each item, after its handle: dragged, or moved with its arrow keys. A lone item
     * has none.
     */
    children: (item: Accessor<T>, index: Accessor<number>) => JSX.Element;
    /** Small Buttons at the end of its header, e.g. to add an item, or a Menu of kinds. */
    actions?: JSX.Element;
    /**
     * The last row, a form of its own, e.g. a field to add an item, with its buttons in
     * `formActions`. Its fields share what's left before them, as a TableEditor's columns do. Its
     * fields don't submit the form it's in, or stop it.
     */
    form?: JSX.Element;
    /**
     * The form's buttons, at its end, centred on its fields' line and in line with the rows'
     * buttons, e.g. a small `type="submit"` Button.
     */
    formActions?: JSX.Element;
    /**
     * Called as `form` is submitted, with Enter in a field or a `type="submit"` Button, once its
     * fields' checks pass.
     */
    submit?: () => void;
    /** In a ListEmpty when there are no items; "Nothing to show." without it. */
    empty?: JSX.Element;
    /** Its handles, and what's in its rows. */
    disabled?: boolean;
    /** On its wrapper. */
    class?: Class;
  },
) {
  const words = useLocale(),
    frame = useTableFrame();
  let $rows: HTMLUListElement | undefined;
  const reorder = createReorder({
      count: () => props.items.length,
      items: () => [...($rows?.children ?? [])],
      move: (from, to) => {
        const items = [...props.items];
        items.splice(to, 0, ...items.splice(from, 1));
        props.setItems(items);
      },
    }),
    inline = createInlineForm(() => props.submit);
  return (
    <FieldGroup
      label={props.label}
      hideLabel={props.hideLabel}
      optional={props.optional}
      hint={props.hint}
      error={props.error}
      disabled={props.disabled}
      class={props.class}
    >
      {/* too narrow for its rows, it scrolls sideways rather than squashing them */}
      <ScrollArea orientation="horizontal" class={[frame.surface, frame.bleed]}>
        <div {...reorder.area} class={tableClass.rows}>
          <Show when={props.actions}>
            <div
              class={[
                "flex items-center justify-end gap-2",
                tableClass.row,
                tableClass.header,
                tableClass.inset,
                !frame.framed && "rounded-t-(--fl-inner)",
              ]}
            >
              {props.actions}
            </div>
          </Show>
          <ul ref={(el) => ($rows = el)} role="list" class={tableClass.rows}>
            <InListEditor value>
              <For
                each={props.items}
                keyed={(item) => (props.key ? props.key(item) : item)}
                fallback={<ListEmpty>{props.empty}</ListEmpty>}
              >
                {(item, at) => (
                  <li
                    {...reorder.row(at)}
                    class={[
                      "relative flex items-center",
                      // a wrapped row's handle is on its first line, as its icon and meta are
                      "has-data-wrap:items-start [&:has([data-wrap])>[data-handle]]:mt-0.5",
                      // as one, handle and all, when its row opens something
                      "has-data-interactive:hover:bg-fl-hover",
                      // only one row can't be moved, so it has no handle
                      props.items.length > 1 && "pl-2",
                      reorder.marks(at()),
                    ]}
                  >
                    <Show when={props.items.length > 1}>
                      <reorder.Handle at={at} label={words.moveRow(at() + 1)} />
                    </Show>
                    {props.children(item, at)}
                  </li>
                )}
              </For>
            </InListEditor>
          </ul>
          <Show when={props.form}>
            <div
              ref={inline.tie}
              // its fields bare, their text in line with the rows'; to its corners, which its ring follows
              class={[
                "flex flex-wrap items-start gap-1 py-1.5 pr-(--fl-inset) rounded-b-(--fl-inner)",
                // clear of the rows' handles, as their text is
                props.items.length > 1 && "pl-8",
                bareFields.fields,
                bareFields.row,
              ]}
            >
              {inline.form}
              {/* its fields share what's left before its buttons, as a TableEditor's columns do */}
              <div class="grow min-w-0 grid grid-flow-col auto-cols-fr gap-1">
                {inline.fields(() => props.form)}
              </div>
              <Show when={props.formActions}>
                {/* centred on its fields' line */}
                <div class="flex items-center gap-0.5 h-10 ml-auto">{props.formActions}</div>
              </Show>
            </div>
          </Show>
        </div>
      </ScrollArea>
    </FieldGroup>
  );
}
