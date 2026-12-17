import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { CodeIcon } from "@solar-icons/solid-v2/bold/code";
import { LinkIcon } from "@solar-icons/solid-v2/bold/link";
import { ListOrderedIcon } from "@solar-icons/solid-v2/bold/list-ordered";
import { ListUnorderedIcon } from "@solar-icons/solid-v2/bold/list-unordered";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";
import { QuoteIcon } from "@solar-icons/solid-v2/bold/quote";
import { TextBoldIcon } from "@solar-icons/solid-v2/bold/text-bold";
import { TextCrossIcon } from "@solar-icons/solid-v2/bold/text-cross";
import { TextItalicIcon } from "@solar-icons/solid-v2/bold/text-italic";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { AltArrowDownIcon } from "@solar-icons/solid-v2/linear/alt-arrow-down";
import type { JSX } from "@solidjs/web";
import { Editor } from "@tiptap/core";
import { isAllowedUri } from "@tiptap/extension-link";
import type { Node as EditorNode } from "@tiptap/pm/model";
import { NodeSelection, Selection } from "@tiptap/pm/state";
import {
  createEffect,
  createMemo,
  createSignal,
  For,
  getOwner,
  omit,
  Show,
  untrack,
  useContext,
} from "solid-js";

import { fromComark, toComark, type RichText } from "../comark";
import { useLocale } from "../locale";
import { extensions, type EditorComponent, type EditorComponents, type EditorProp } from "../rich";
import { alt, mod } from "../shortcuts";
import { inputClass, richClass } from "../styles";
import type { Class } from "../types";
import Button from "./Button";
import Dialog from "./Dialog";
import Field, { type Control, type FieldProps } from "./Field";
import FileDrop from "./FileDrop";
import Icon from "./Icon";
import InCode from "./InCode";
import Input from "./Input";
import Menu, { MenuItems, MenuTrigger } from "./Menu";
import ScrollArea from "./ScrollArea";
import Select from "./Select";
import Switch from "./Switch";

type Attrs = Record<string, any>;

// what the settings dialog asks for, e.g. a component's props or a link's address
type Settings = {
  title: string;
  fields: Record<string, EditorProp & { validate?: (value: string) => string | undefined }>;
  attrs: Attrs;
  // an image's, to choose a file in place of an address
  upload?: (file: File) => Promise<string>;
  save: (attrs: Attrs) => void;
};

// an address as it's typed, e.g. example.com or ada@example.com, with the scheme it needs
const whole = (href: string) => {
  const typed = href.trim();
  if (/^[^\s/:@]+@[^\s/:@]+$/.test(typed)) return `mailto:${typed}`;
  return /^([\w-]+\.)+[a-z]{2,}([/?#:]|$)/i.test(typed) ? `https://${typed}` : typed;
};

// formatted text, edited as it's read. in and out as TipTap's JSON, or as text in Comark, so it can
// be edited as that too
export default function RichEditor(
  props: FieldProps & {
    value?: RichText;
    setValue?: (value: RichText) => void;
    // in place of value: the text stays as it was written until it's edited, and what can't be
    // held as formatted text, e.g. a table, is kept in it as its source
    comark?: string;
    setComark?: (comark: string) => void;
    // the app's own, by the names they have in its value; read once, as the value's made of them
    components?: EditorComponents;
    // stores an image, and resolves to its address; without it, images are given by address
    upload?: (file: File) => Promise<string>;
    placeholder?: string;
    disabled?: boolean;
    class?: Class;
  },
) {
  const words = useLocale(),
    owner = getOwner(),
    framed = useContext(InCode),
    components = untrack(() => props.components) ?? {};
  let $content!: HTMLDivElement,
    control!: Control,
    // the value that's shown: the last given in or out
    shown: RichText | undefined,
    // the Comark that's shown, as it was given, and as what was read from it is written
    given: string | undefined,
    written: string | undefined,
    // the Comark last given in or out
    text: string | undefined;
  const [editor, setEditor] = createSignal<Editor>(),
    // counts the editor's changes, so what's read from it is read again
    [changes, setChanges] = createSignal(0),
    // Comark takes a moment to read, and can't be edited before
    [ready, setReady] = createSignal(untrack(() => props.comark === undefined)),
    read = <T,>(from: (editor: Editor) => T) => {
      changes();
      const now = editor();
      return now && from(now);
    },
    on = (name: string, attrs?: Attrs) => !!read((now) => now.isActive(name, attrs)),
    chain = () => editor()!.chain().focus();

  const attributes = (): Record<string, string> => ({
    class: [
      framed ? "min-h-64 p-4" : "min-h-40 px-[calc(var(--fl-inset)-1px)] py-4",
      `${richClass.text} outline-none`,
      "[&_.ProseMirror-selectednode]:outline-2 [&_.ProseMirror-selectednode]:outline-offset-2",
      "[&_.ProseMirror-selectednode]:outline-fl-accent [&_.ProseMirror-selectednode]:rounded-md",
      "[&_.ProseMirror-gapcursor]:after:border-fl-fg!",
    ].join(" "),
    role: "textbox",
    "aria-multiline": "true",
    // its frame is outlined, as it is for code
    ...(framed && { "data-code": "" }),
    "aria-label": props.label,
    ...(props.disabled && { "aria-disabled": "true" }),
    ...Object.fromEntries(Object.entries({ ...control }).filter(([, value]) => value)),
  });

  // an effect, as onSettled can't draw the components in it
  createEffect(
    () => {},
    () =>
      untrack(() => {
        const created = new Editor({
          element: $content,
          extensions: extensions(components, owner),
          editable: !props.disabled,
          editorProps: {
            attributes: attributes(),
            handleDoubleClickOn: (_view, _pos, node, pos) => configure(node, pos),
            handleKeyDown: (view, event) => {
              const { selection } = view.state;
              return (
                event.key === "Enter"
                && selection instanceof NodeSelection
                && configure(selection.node, selection.from)
              );
            },
          },
          onUpdate: ({ editor }) => {
            shown = valueOf(editor);
            props.setValue?.(shown);
            if (!props.setComark) return;
            const now = toComark(shown);
            // with every change undone, it's as it was; a file still ends in a new line
            text = now === written ? given! : given!.endsWith("\n") ? `${now}\n` : now;
            props.setComark(text);
          },
        });
        load(created, props.value);
        setEditor(created);
        created.on("transaction", () => setChanges((count) => count + 1));
        return () => created.destroy();
      }),
  );

  const valueOf = (from: Editor) => {
    const value = from.getJSON() as RichText;
    if (!value.attrs?.frontmatter) delete value.attrs;
    return value;
  };

  // shows a value from outside, without giving it back or leaving it to be undone. one that isn't
  // the editor's throws, rather than losing what it doesn't know
  const load = (into: Editor, value: RichText | undefined) => {
    const { schema, doc, tr } = into.state,
      next = value
        ? schema.nodeFromJSON(value)
        : schema.node("doc", null, [schema.node("paragraph")]);
    next.check();
    shown = value;
    if (next.eq(doc)) return;
    tr.replaceWith(0, doc.content.size, next.content);
    tr.setDocAttribute("frontmatter", next.attrs.frontmatter);
    into.view.dispatch(
      tr
        .setSelection(Selection.atStart(tr.doc))
        .setMeta("addToHistory", false)
        .setMeta("preventUpdate", true),
    );
  };
  createEffect(
    () => [editor(), props.value] as const,
    ([into, value]) => {
      if (into && value && value !== shown) load(into, value);
    },
  );
  createEffect(
    () => [editor(), props.comark] as const,
    ([into, comark]) => {
      if (!into || comark === undefined || comark === text) return;
      let stale = false;
      text = comark;
      void fromComark(comark, components).then((value) => {
        if (stale) return;
        load(into, value);
        given = comark;
        written = toComark(valueOf(into));
        setReady(true);
      });
      return () => void (stale = true);
    },
  );
  createEffect(
    () => [editor(), attributes(), !props.disabled] as const,
    ([now, attributes, editable]) => {
      now?.setOptions({ editorProps: { ...now.options.editorProps, attributes } });
      now?.setEditable(editable, false);
    },
  );

  const [open, setOpen] = createSignal(false),
    [settings, setSettings] = createSignal<Settings>(),
    ask = (next: Settings) => {
      setSettings(next);
      setOpen(true);
    };

  const imageFields = (): Settings["fields"] => ({
      src: { label: words.address },
      alt: { label: words.altText, hint: words.altTextHint, optional: true },
    }),
    // what can be changed of a node, if anything
    settingsOf = (name: string): Pick<Settings, "fields" | "upload"> & { label: string } => {
      const component: EditorComponent | undefined = components[name];
      return component
        ? { label: component.label, fields: component.props ?? {} }
        : { label: words.image, fields: imageFields(), upload: props.upload };
    },
    configurable = (name: string) =>
      name === "image" || !!Object.keys(components[name]?.props ?? {}).length,
    configure = (node: EditorNode, pos: number) => {
      if (props.disabled || !configurable(node.type.name)) return false;
      const { label, ...rest } = settingsOf(node.type.name);
      // a double-click selects it as text
      if (node.isAtom) chain().setNodeSelection(pos).run();
      ask({
        ...rest,
        title: words.edit(label),
        attrs: node.attrs,
        save: (attrs) =>
          chain()
            .command(({ tr }) => {
              if (tr.doc.nodeAt(pos)?.type !== node.type) return false;
              // one at a time, as replacing the node would lose its selection
              for (const [key, value] of Object.entries(attrs))
                tr.setNodeAttribute(pos, key, value);
              return true;
            })
            .run(),
      });
      return true;
    },
    // the component or image that's selected, or that the caret's in
    current = createMemo(() =>
      read(({ state: { selection } }) => {
        if (selection instanceof NodeSelection) {
          const { node, from } = selection;
          if (node.type.name === "image" || components[node.type.name]) return { node, pos: from };
        }
        const { $from } = selection;
        for (let depth = $from.depth; depth > 0; depth--)
          if (components[$from.node(depth).type.name])
            return { node: $from.node(depth), pos: $from.before(depth) };
        return undefined;
      }),
    );

  const place = (name: string, attrs: Attrs) => {
      const container = components[name]?.kind === "container";
      // around what's selected, where it can be
      if (container && chain().wrapIn(name, attrs).run()) return;
      chain()
        .insertContent({
          type: name,
          attrs,
          ...(container && { content: [{ type: "paragraph" }] }),
        })
        .run();
    },
    insert = (name: string) => {
      const { label, ...rest } = settingsOf(name),
        attrs = Object.fromEntries(
          Object.entries(rest.fields).map(([key, field]) => [key, field.default ?? null]),
        );
      if (!configurable(name)) return place(name, attrs);
      ask({ ...rest, title: label, attrs, save: (attrs) => place(name, attrs) });
    },
    editLink = () =>
      ask({
        title: words.link,
        fields: {
          href: {
            label: words.address,
            hint: on("link") ? words.addressHint : undefined,
            optional: on("link"),
            validate: (href) => (isAllowedUri(whole(href)) ? undefined : words.addressInvalid),
          },
        },
        attrs: { href: editor()!.getAttributes("link").href ?? null },
        save: (attrs) => {
          const href = attrs.href && whole(attrs.href);
          const { empty } = editor()!.state.selection;
          if (!href) chain().extendMarkRange("link").unsetLink().run();
          // with nothing selected to link, its address is its text
          else if (empty && !on("link"))
            chain()
              .insertContent({
                type: "text",
                text: href,
                marks: [{ type: "link", attrs: { href } }],
              })
              .run();
          else chain().extendMarkRange("link").setLink({ href }).run();
        },
      });

  const styles = () => [
      {
        label: words.paragraph,
        active: () => !on("heading") && !on("codeBlock") && !on("comark"),
        run: () => chain().setParagraph().run(),
        shortcut: [mod, alt, "0"],
      },
      ...([1, 2, 3] as const).map((level) => ({
        label: words.heading(level),
        active: () => on("heading", { level }),
        run: () => chain().setHeading({ level }).run(),
        shortcut: [mod, alt, `${level}`],
      })),
      {
        label: words.codeBlock,
        active: () => on("codeBlock"),
        run: () => chain().setCodeBlock().run(),
        shortcut: [mod, alt, "C"],
      },
    ],
    toggle = (
      label: string,
      name: string,
      shortcut: string[],
      icon: JSX.Element,
      run: () => void,
    ) => (
      <Button
        size="small"
        label={label}
        shortcut={shortcut}
        pressed={on(name)}
        disabled={props.disabled}
        onClick={run}
      >
        <Icon>{icon}</Icon>
      </Button>
    );

  return (
    <Field {...omit(props, "class")} hideLabel={framed || props.hideLabel}>
      {(given) => {
        control = given;
        return (
          <div
            data-bone
            inert={!ready()}
            class={[
              !framed && [
                inputClass(props.error),
                "has-[.tiptap:focus-visible]:outline-2 has-[.tiptap:focus-visible]:-outline-offset-1 outline-fl-accent",
              ],
              "flex flex-col max-h-160 text-sm",
              props.disabled && "opacity-50",
              props.class,
            ]}
          >
            <div
              role="toolbar"
              aria-label={words.formatting}
              // the text keeps its focus while its buttons are clicked; a menu takes it, for its keys
              onMouseDown={(event) => {
                if (!(event.target as Element).closest("[aria-haspopup]")) event.preventDefault();
              }}
              class="shrink-0 flex flex-wrap items-center gap-x-4 gap-y-2 p-2 border-b border-fl-fg/10"
            >
              <Menu>
                <MenuTrigger size="small" disabled={props.disabled} class="w-34 justify-between">
                  {styles().find((style) => style.active())?.label ?? words.comark}
                  <Icon>
                    <AltArrowDownIcon />
                  </Icon>
                </MenuTrigger>
                <MenuItems label={words.textStyle}>
                  <For each={styles()}>
                    {(style) => (
                      <Button
                        pressed={style.active()}
                        shortcut={style.shortcut}
                        onClick={style.run}
                      >
                        {style.label}
                      </Button>
                    )}
                  </For>
                </MenuItems>
              </Menu>
              <div class="flex items-center gap-1">
                {toggle(words.bold, "bold", [mod, "B"], <TextBoldIcon />, () =>
                  chain().toggleBold().run(),
                )}
                {toggle(words.italic, "italic", [mod, "I"], <TextItalicIcon />, () =>
                  chain().toggleItalic().run(),
                )}
                {toggle(words.strikethrough, "strike", [mod, "⇧", "S"], <TextCrossIcon />, () =>
                  chain().toggleStrike().run(),
                )}
                {toggle(words.code, "code", [mod, "E"], <CodeIcon />, () =>
                  chain().toggleCode().run(),
                )}
                <Button
                  size="small"
                  label={words.link}
                  pressed={on("link")}
                  disabled={props.disabled}
                  onClick={editLink}
                >
                  <Icon>
                    <LinkIcon />
                  </Icon>
                </Button>
              </div>
              <div class="flex items-center gap-1">
                {toggle(
                  words.bulletedList,
                  "bulletList",
                  [mod, "⇧", "8"],
                  <ListUnorderedIcon />,
                  () => chain().toggleBulletList().run(),
                )}
                {toggle(
                  words.numberedList,
                  "orderedList",
                  [mod, "⇧", "7"],
                  <ListOrderedIcon />,
                  () => chain().toggleOrderedList().run(),
                )}
                {toggle(words.quote, "blockquote", [mod, "⇧", "B"], <QuoteIcon />, () =>
                  chain().toggleBlockquote().run(),
                )}
              </div>
              <Menu>
                <MenuTrigger size="small" disabled={props.disabled}>
                  <Icon>
                    <AddIcon />
                  </Icon>
                  {words.insert}
                </MenuTrigger>
                <MenuItems label={words.insert}>
                  <Button onClick={() => insert("image")}>{words.image}</Button>
                  <Button onClick={() => chain().setHorizontalRule().run()}>{words.divider}</Button>
                  <For each={Object.entries(components)}>
                    {([name, component]) => (
                      <Button onClick={() => insert(name)}>{component.label}</Button>
                    )}
                  </For>
                </MenuItems>
              </Menu>
              <Show when={!props.disabled && current()}>
                {(found) => {
                  const name = () => found().node.type.name,
                    label = () => settingsOf(name()).label;
                  return (
                    <div class="flex items-center gap-1 ml-auto">
                      <Show when={configurable(name())}>
                        <Button
                          size="small"
                          label={words.edit(label())}
                          onClick={() => configure(found().node, found().pos)}
                        >
                          <Icon>
                            <PenIcon />
                          </Icon>
                        </Button>
                      </Show>
                      <Button
                        size="small"
                        label={words.remove(label().toLowerCase())}
                        onClick={() => {
                          const { node, pos } = found();
                          chain()
                            .deleteRange({ from: pos, to: pos + node.nodeSize })
                            .run();
                        }}
                      >
                        <Icon>
                          <TrashBinMinimalisticIcon />
                        </Icon>
                      </Button>
                    </div>
                  );
                }}
              </Show>
            </div>
            <ScrollArea class="min-h-0 rounded-b-[inherit]" content="relative">
              <Show
                when={props.placeholder && ready() && (!editor() || read((now) => now.isEmpty))}
              >
                <p
                  aria-hidden="true"
                  class={[
                    "absolute inset-x-0 top-0 py-4 text-sm/relaxed text-fl-subtle pointer-events-none",
                    framed ? "px-4" : "px-[calc(var(--fl-inset)-1px)]",
                  ]}
                >
                  {props.placeholder}
                </p>
              </Show>
              <div ref={(el) => ($content = el)} />
            </ScrollArea>
            {/* its form is in whichever form the editor's in, which mustn't be sent with it */}
            <div class="contents" onSubmit={(event) => event.stopPropagation()}>
              {/* a dialog each, so none shows what was typed, or was wrong, in the last */}
              <Show when={settings()} keyed>
                {(settings) => (
                  <SettingsDialog
                    open={open()}
                    settings={settings}
                    onClose={() => {
                      setOpen(false);
                      editor()?.view.focus();
                    }}
                  />
                )}
              </Show>
            </div>
          </div>
        );
      }}
    </Field>
  );
}

function SettingsDialog(props: { open: boolean; settings: Settings; onClose: () => void }) {
  const words = useLocale(),
    [draft, setDraft] = createSignal<Attrs>(untrack(() => props.settings.attrs)),
    [files, setFiles] = createSignal<File[]>([]),
    [failed, setFailed] = createSignal(false),
    set = (name: string, value: unknown) => setDraft((now) => ({ ...now, [name]: value }));
  return (
    <Dialog
      open={props.open}
      title={props.settings.title}
      onClose={props.onClose}
      onSubmit={async () => {
        const { settings } = props;
        const attrs = Object.fromEntries(
          Object.keys(settings.fields).map((name) => [name, draft()[name] ?? null]),
        );
        if (files()[0]) {
          setFailed(false);
          try {
            attrs.src = await settings.upload!(files()[0]);
          } catch {
            setFailed(true);
            return false;
          }
        }
        settings.save(attrs);
        return true;
      }}
      actions={
        <>
          <Button type="button" onClick={props.onClose}>
            {words.cancel}
          </Button>
          <Button variant="accent" type="submit">
            {words.save}
          </Button>
        </>
      }
    >
      <Show when={props.settings.upload}>
        <FileDrop
          label={words.imageFile}
          hint={words.imageFileHint}
          error={failed() ? words.uploadFailed : undefined}
          accept="image/*"
          files={files()}
          setFiles={setFiles}
        />
      </Show>
      <For each={Object.entries(props.settings.fields)}>
        {([name, field]) => (
          <PropField
            field={field}
            // a file stands in for an address
            required={!field.optional && !files().length}
            value={draft()[name]}
            setValue={(value) => set(name, value)}
          />
        )}
      </For>
    </Dialog>
  );
}

// a prop's field, by its type; one left empty is null
function PropField(props: {
  field: Settings["fields"][string];
  required: boolean;
  value: unknown;
  setValue: (value: unknown) => void;
}) {
  const words = useLocale(),
    text = () => (props.value === null || props.value === undefined ? "" : `${props.value}`),
    shared = () => ({
      label: props.field.label,
      hint: props.field.hint,
      optional: props.field.optional,
    });
  return (
    <Show
      when={props.field.type !== "boolean"}
      fallback={<Switch {...shared()} checked={!!props.value} setChecked={props.setValue} />}
    >
      <Show
        when={props.field.options}
        fallback={
          <Input
            {...shared()}
            type={props.field.type === "number" ? "number" : "text"}
            step={props.field.type === "number" ? "any" : undefined}
            required={props.required}
            validate={props.field.validate}
            value={text()}
            setValue={(value) =>
              props.setValue(!value ? null : props.field.type === "number" ? Number(value) : value)
            }
          />
        }
      >
        {(options) => (
          <Select
            {...shared()}
            options={
              props.field.optional ? [{ value: "", label: words.none }, ...options()] : options()
            }
            value={text()}
            setValue={(value) => props.setValue(value || null)}
          />
        )}
      </Show>
    </Show>
  );
}

export { type EditorComponent, type EditorComponents, type EditorProp };
