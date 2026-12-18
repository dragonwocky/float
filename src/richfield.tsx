import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { CodeIcon } from "@solar-icons/solid-v2/bold/code";
import { CodeFileIcon } from "@solar-icons/solid-v2/bold/code-file";
import { CodeSquareIcon } from "@solar-icons/solid-v2/bold/code-square";
import { EraserIcon } from "@solar-icons/solid-v2/bold/eraser";
import { GalleryIcon } from "@solar-icons/solid-v2/bold/gallery";
import { HighlighterIcon } from "@solar-icons/solid-v2/bold/highlighter";
import { LinkRoundIcon } from "@solar-icons/solid-v2/bold/link-round";
import { ListCheckIcon } from "@solar-icons/solid-v2/bold/list-check";
import { ListOrderedIcon } from "@solar-icons/solid-v2/bold/list-ordered";
import { ListUnorderedIcon } from "@solar-icons/solid-v2/bold/list-unordered";
import { ParagraphIcon } from "@solar-icons/solid-v2/bold/paragraph";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";
import { QuoteIcon } from "@solar-icons/solid-v2/bold/quote";
import { SeparatorHorizontalIcon } from "@solar-icons/solid-v2/bold/separator-horizontal";
import { SubscriptIcon } from "@solar-icons/solid-v2/bold/subscript";
import { SuperscriptIcon } from "@solar-icons/solid-v2/bold/superscript";
import { TableMinimalisticIcon } from "@solar-icons/solid-v2/bold/table-minimalistic";
import { TextBoldIcon } from "@solar-icons/solid-v2/bold/text-bold";
import { TextCrossIcon } from "@solar-icons/solid-v2/bold/text-cross";
import { TextHeadingIcon } from "@solar-icons/solid-v2/bold/text-heading";
import { TextItalicIcon } from "@solar-icons/solid-v2/bold/text-italic";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { UnlinkMinimalisticIcon } from "@solar-icons/solid-v2/bold/unlink-minimalistic";
import { Widget5Icon } from "@solar-icons/solid-v2/bold/widget-5";
import { AltArrowDownIcon } from "@solar-icons/solid-v2/linear/alt-arrow-down";
import type { JSX } from "@solidjs/web";
import { Editor, getMarkRange } from "@tiptap/core";
import { isAllowedUri } from "@tiptap/extension-link";
import type { Node as EditorNode } from "@tiptap/pm/model";
import {
  NodeSelection,
  Plugin,
  PluginKey,
  Selection,
  TextSelection,
  type EditorState,
} from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";
import {
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  For,
  getOwner,
  Show,
  untrack,
} from "solid-js";

import { fromComark, toComark, type RichText } from "./comark";
import Button from "./components/Button";
import Dialog from "./components/Dialog";
import type { Control } from "./components/Field";
import FileDrop from "./components/FileDrop";
import Icon from "./components/Icon";
import Input from "./components/Input";
import { KbdGroup } from "./components/Kbd";
import Menu, { MenuItems, MenuTrigger } from "./components/Menu";
import { Panel } from "./components/Popover";
import ScrollArea from "./components/ScrollArea";
import Select from "./components/Select";
import Switch from "./components/Switch";
import { useLocale } from "./locale";
import {
  asComark,
  extensions,
  type EditorComponent,
  type EditorComponents,
  type EditorProp,
} from "./rich";
import { alt, mod } from "./shortcuts";
import { activeRowClass, linkClass, listPad, richClass, rowClass } from "./styles";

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

// one of what a line can be or have put in it, in the Insert and slash menus
type Block = {
  label: string;
  description?: string;
  icon: () => JSX.Element;
  shortcut?: string[];
  run: () => void;
};

// its icon and shortcut level with its label's line, above its description
const blockRowClass = "items-start py-2";

function BlockRow(props: { block: Block }) {
  return (
    <>
      <span class="flex items-center h-lh">
        <Icon tone="muted">{props.block.icon()}</Icon>
      </span>
      <span class="flex flex-col min-w-0">
        <span class="truncate">{props.block.label}</span>
        <Show when={props.block.description}>
          <span class="max-w-56 text-xs text-fl-muted text-pretty">{props.block.description}</span>
        </Show>
      </span>
    </>
  );
}

// a slash typed at a line's start or after a space, and what's typed after it, up to the caret
type Slash = { from: number; to: number; query: string };

const slashKey = new PluginKey<{ found?: Slash; dismissed?: number }>("slash");

const slashAt = ({ selection }: EditorState): Slash | undefined => {
  const { $from, empty } = selection;
  if (!empty || $from.parent.type.spec.code || $from.marks().some((mark) => mark.type.spec.code))
    return;
  // a line break is a space, and anything else that isn't text a character that isn't
  const before = $from.parent.textBetween(0, $from.parentOffset, undefined, (leaf) =>
    leaf.type.name === "hardBreak" ? "\n" : "\ufffc",
  );
  const match = /(?:^|\s)\/([^\s/]*)$/.exec(before);
  if (!match) return;
  return { from: $from.pos - match[1].length - 1, to: $from.pos, query: match[1] };
};

// finds the slash, and names it as the anchor of the menu it opens; closed by escape, it stays closed
// until the slash goes
const slashPlugin = (anchor: string) =>
  new Plugin({
    key: slashKey,
    state: {
      init: (): { found?: Slash; dismissed?: number } => ({}),
      apply: (tr, last, _old, state) => {
        const found = slashAt(state),
          dismissed: number | undefined =
            tr.getMeta(slashKey)
            ?? (last.dismissed === undefined ? undefined : tr.mapping.map(last.dismissed));
        if (!found || found.from !== dismissed) return { found };
        return { dismissed };
      },
    },
    props: {
      decorations: (state) => {
        const found = slashKey.getState(state)?.found;
        return (
          found
          && DecorationSet.create(state.doc, [
            Decoration.inline(found.from, found.to, {
              "data-slash": "",
              style: `anchor-name: ${anchor}`,
            }),
          ])
        );
      },
    },
  });

// selected text, which formatting's offered over once it's chosen: not while the pointer's still
// selecting, or in code, which has none
const selectedKey = new PluginKey<boolean>("selected");

const selectedAt = (state: EditorState) => {
  const { selection } = state;
  if (selectedKey.getState(state) || !(selection instanceof TextSelection) || selection.empty)
    return;
  if (selection.$from.parent.type.spec.code || selection.$to.parent.type.spec.code) return;
  return selection;
};

// tracks the pointer, and names the selection as the anchor of what's offered over it
const selectedPlugin = (anchor: string) =>
  new Plugin({
    key: selectedKey,
    state: {
      init: () => false,
      apply: (tr, down: boolean) => tr.getMeta(selectedKey) ?? down,
    },
    view: (view) => {
      const up = () => {
        if (selectedKey.getState(view.state))
          view.dispatch(view.state.tr.setMeta(selectedKey, false));
      };
      window.addEventListener("pointerup", up);
      return { destroy: () => window.removeEventListener("pointerup", up) };
    },
    props: {
      handleDOMEvents: {
        pointerdown: (view) => {
          view.dispatch(view.state.tr.setMeta(selectedKey, true));
          return false;
        },
      },
      decorations: (state) => {
        const found = selectedAt(state);
        return (
          found
          && DecorationSet.create(state.doc, [
            Decoration.inline(found.from, found.to, { style: `anchor-name: ${anchor}` }),
          ])
        );
      },
    },
  });

// what has its own buttons below it: a component or image that's selected, or a link or component
// that's clicked into, until the caret moves or the text changes, so typing never shows them. none
// while text is selected, which has its formatting's over it
type About =
  | { kind: "link"; from: number; to: number; href: string }
  | { kind: "node"; node: EditorNode; pos: number };

const aboutAt = (state: EditorState, components: EditorComponents): About | undefined => {
  const { selection } = state;
  if (selection instanceof TextSelection && !selection.empty) return;
  if (selection instanceof NodeSelection) {
    const { node, from } = selection;
    if (node.type.name === "image" || components[node.type.name])
      return { kind: "node", node, pos: from };
  }
  if (!aboutKey.getState(state)) return;
  const { $from } = selection,
    link = state.schema.marks.link,
    range = link && selection.empty && getMarkRange($from, link);
  if (range) {
    const href = state.doc.nodeAt(range.from)?.marks.find((mark) => mark.type === link)?.attrs.href;
    return { kind: "link", ...range, href };
  }
  for (let depth = $from.depth; depth > 0; depth--) {
    const node = $from.node(depth);
    if (components[node.type.name]) return { kind: "node", node, pos: $from.before(depth) };
  }
};

// whether the caret was put where it is by a click
const aboutKey = new PluginKey<boolean>("about");

// tracks clicks, and names what has buttons as their anchor
const aboutPlugin = (anchor: string, components: EditorComponents) =>
  new Plugin({
    key: aboutKey,
    state: {
      init: () => false,
      apply: (tr, clicked: boolean) =>
        tr.getMeta(aboutKey) ?? (clicked && !tr.docChanged && !tr.selectionSet),
    },
    // after the editor's own, which may move the caret as the pointer's let go
    view: (view) => {
      const click = () => view.dispatch(view.state.tr.setMeta(aboutKey, true));
      view.dom.addEventListener("click", click);
      return { destroy: () => view.dom.removeEventListener("click", click) };
    },
    props: {
      decorations: (state) => {
        const found = aboutAt(state, components),
          style = `anchor-name: ${anchor}`;
        if (!found) return;
        return DecorationSet.create(state.doc, [
          found.kind === "link"
            ? Decoration.inline(found.from, found.to, { style })
            : Decoration.node(found.pos, found.pos + found.node.nodeSize, { style }),
        ]);
      },
    },
  });

// a RichEditor's formatted text, edited as it's read; in a module of its own, so TipTap's only loaded
// once there's some
export default function RichField(props: {
  label: string;
  control: Control;
  // as Comark: it stays as it was written until it's edited, and what can't be held as formatted
  // text, e.g. a callout, is kept in it as its source
  text?: string;
  setText?: (text: string) => void;
  // in place of text, as TipTap's JSON
  json?: RichText;
  setJson?: (json: RichText) => void;
  // read once, as the value's made of them
  components?: EditorComponents;
  upload?: (file: File) => Promise<string>;
  placeholder?: string;
  disabled?: boolean;
}) {
  const words = useLocale(),
    owner = getOwner(),
    components = untrack(() => props.components) ?? {};
  let $content!: HTMLDivElement,
    // the value that's shown: the last given in or out
    shown: RichText | undefined,
    // the text that's shown, as it was given, and as what was read from it is written
    given: string | undefined,
    written: string | undefined,
    // the text last given in or out
    text: string | undefined;
  const [editor, setEditor] = createSignal<Editor>(),
    // counts the editor's changes, so what's read from it is read again
    [changes, setChanges] = createSignal(0),
    // text takes a moment to read, and can't be edited before
    [ready, setReady] = createSignal(untrack(() => !props.text?.trim())),
    read = <T,>(from: (editor: Editor) => T) => {
      changes();
      const now = editor();
      return now && from(now);
    },
    on = (name: string, attrs?: Attrs) => !!read((now) => now.isActive(name, attrs)),
    chain = () => editor()!.chain().focus();
  const slashId = createUniqueId();

  const attributes = (): Record<string, string> => ({
    class: [
      `min-h-64 p-4 ${richClass.text} outline-none`,
      // a selected block's tinted; an image, which covers what's behind it, lets it through
      "[&_.ProseMirror-selectednode]:bg-fl-tint",
      "[&_img.ProseMirror-selectednode]:opacity-60",
      "[&_.ProseMirror-gapcursor]:after:border-fl-fg!",
    ].join(" "),
    role: "textbox",
    "aria-multiline": "true",
    // its frame is outlined, as it is for code, though its inline code is drawn as text's is
    "data-rich": "",
    "aria-label": props.label,
    ...(props.disabled && { "aria-disabled": "true" }),
    // the slash menu's, as a combobox's
    ...(matches().length && {
      "aria-controls": `${slashId}-list`,
      "aria-activedescendant": `${slashId}-${at()}`,
    }),
    ...Object.fromEntries(Object.entries({ ...props.control }).filter(([, value]) => value)),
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
              if (onSlashKey(event)) return true;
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
            props.setJson?.(shown);
            if (props.text === undefined) return;
            const now = toComark(shown);
            // with every change undone, it's as it was; a file still ends in a new line
            text = now === written ? given! : given!.endsWith("\n") ? `${now}\n` : now;
            props.setText?.(text);
          },
        });
        created.registerPlugin(slashPlugin(`--${slashId}`));
        created.registerPlugin(selectedPlugin(`--${slashId}-selected`));
        created.registerPlugin(aboutPlugin(`--${slashId}-about`, components));
        load(created, props.json);
        setEditor(created);
        // and as it gains or loses focus, which isn't a transaction
        for (const event of ["transaction", "focus", "blur"] as const)
          created.on(event, () => setChanges((count) => count + 1));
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
    () => [editor(), props.json] as const,
    ([into, value]) => {
      if (into && value && value !== shown) load(into, value);
    },
  );
  createEffect(
    () => [editor(), props.text] as const,
    ([into, now]) => {
      if (!into || now === undefined || now === text) return;
      let stale = false;
      text = now;
      const read = (value?: RichText) => {
        if (stale) return;
        load(into, value);
        given = now;
        written = toComark(valueOf(into));
        setReady(true);
      };
      // nothing to read, so it needn't load what reads it
      if (!now.trim()) return read();
      void fromComark(now, components).then(read);
      return () => void (stale = true);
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
    // what the caret's in, with buttons of its own
    about = createMemo(() =>
      props.disabled ? undefined : read((now) => aboutAt(now.state, components)),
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
        description: words.paragraphDescription,
        active: () => !on("heading") && !on("codeBlock") && !on("comark"),
        run: () => chain().setParagraph().run(),
        shortcut: [mod, alt, "0"],
        icon: () => <ParagraphIcon />,
      },
      ...([1, 2, 3] as const).map((level) => ({
        label: words.heading(level),
        description: words.headingDescription(level),
        active: () => on("heading", { level }),
        run: () => chain().setHeading({ level }).run(),
        shortcut: [mod, alt, `${level}`],
        icon: () => <TextHeadingIcon />,
      })),
      {
        label: words.codeBlock,
        description: words.codeBlockDescription,
        active: () => on("codeBlock"),
        run: () => chain().setCodeBlock().run(),
        shortcut: [mod, alt, "C"],
        icon: () => <CodeSquareIcon />,
      },
      {
        label: words.comark,
        description: words.comarkDescription,
        active: () => on("comark"),
        run: () => chain().command(asComark).run(),
        shortcut: [mod, alt, "M"],
        icon: () => <CodeFileIcon />,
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

  // the toolbar's marks, also over selected text
  const markGroups = () => (
    <>
      <div class={divided}>
        {toggle(words.bold, "bold", [mod, "B"], <TextBoldIcon />, () => chain().toggleBold().run())}
        {toggle(words.italic, "italic", [mod, "I"], <TextItalicIcon />, () =>
          chain().toggleItalic().run(),
        )}
        {toggle(words.strikethrough, "strike", [mod, "⇧", "S"], <TextCrossIcon />, () =>
          chain().toggleStrike().run(),
        )}
        {toggle(words.highlight, "highlight", [mod, "⇧", "H"], <HighlighterIcon />, () =>
          chain().toggleMark("highlight").run(),
        )}
      </div>
      <div class={divided}>
        {toggle(words.subscript, "subscript", [mod, ","], <SubscriptIcon />, () =>
          chain().toggleMark("subscript").run(),
        )}
        {toggle(words.superscript, "superscript", [mod, "."], <SuperscriptIcon />, () =>
          chain().toggleMark("superscript").run(),
        )}
      </div>
      <div class={divided}>
        {toggle(words.code, "code", [mod, "E"], <CodeIcon />, () => chain().toggleCode().run())}
        <Button
          size="small"
          label={words.link}
          pressed={on("link")}
          disabled={props.disabled}
          onClick={editLink}
        >
          <Icon>
            <LinkRoundIcon />
          </Icon>
        </Button>
      </div>
      <div class={divided}>
        <Button
          size="small"
          label={words.clearFormatting}
          shortcut={[mod, "\\"]}
          disabled={props.disabled}
          onClick={() => chain().unsetAllMarks().run()}
        >
          <Icon>
            <EraserIcon />
          </Icon>
        </Button>
      </div>
    </>
  );

  const insertTable = () => chain().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(),
    // a toolbar group's line before it, in the gap
    divided =
      "relative flex items-center gap-1 before:absolute before:-left-3 before:inset-y-1 before:border-l before:border-fl-border";

  // what a line can be turned into, or have put in it: the Insert menu's, and a slash's typed in
  // the text
  const blocks = (): Block[] => [
      ...styles(),
      {
        label: words.bulletedList,
        description: words.bulletedListDescription,
        run: () => chain().toggleBulletList().run(),
        shortcut: [mod, "⇧", "8"],
        icon: () => <ListUnorderedIcon />,
      },
      {
        label: words.numberedList,
        description: words.numberedListDescription,
        run: () => chain().toggleOrderedList().run(),
        shortcut: [mod, "⇧", "7"],
        icon: () => <ListOrderedIcon />,
      },
      {
        label: words.taskList,
        description: words.taskListDescription,
        run: () => chain().toggleTaskList().run(),
        shortcut: [mod, "⇧", "9"],
        icon: () => <ListCheckIcon />,
      },
      {
        label: words.quote,
        description: words.quoteDescription,
        run: () => chain().toggleBlockquote().run(),
        shortcut: [mod, "⇧", "B"],
        icon: () => <QuoteIcon />,
      },
      {
        label: words.image,
        description: words.imageDescription,
        run: () => insert("image"),
        icon: () => <GalleryIcon />,
      },
      {
        label: words.divider,
        description: words.dividerDescription,
        run: () => chain().setHorizontalRule().run(),
        icon: () => <SeparatorHorizontalIcon />,
      },
      {
        label: words.table,
        description: words.tableDescription,
        run: insertTable,
        icon: () => <TableMinimalisticIcon />,
      },
      ...Object.entries(components).map(([name, component]) => ({
        label: component.label,
        description: component.description,
        run: () => insert(name),
        icon: component.icon ?? (() => <Widget5Icon />),
      })),
    ],
    slash = createMemo(() =>
      read((now) =>
        now.isFocused && !props.disabled ? slashKey.getState(now.state)?.found : undefined,
      ),
    ),
    // by their names, ignoring case and spaces, e.g. /heading2
    matches = createMemo(() => {
      const query = slash()?.query.toLowerCase();
      if (query === undefined) return [];
      return blocks().filter((block) =>
        block.label.toLowerCase().replace(/\s/g, "").includes(query),
      );
    }),
    // the row the arrow keys are on, back to the first as what's typed changes
    [active, setActive] = createSignal({ query: "", at: 0 }),
    at = () => (active().query === slash()?.query ? active().at : 0),
    choose = (block: Block) => {
      const { from, to } = slash()!;
      chain().deleteRange({ from, to }).run();
      block.run();
    },
    onSlashKey = (event: KeyboardEvent) => {
      const found = matches(),
        query = slash()?.query ?? "";
      if (!found.length) return false;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const step = event.key === "ArrowDown" ? 1 : -1;
        setActive({ query, at: (at() + step + found.length) % found.length });
      } else if (event.key === "Enter" || event.key === "Tab") choose(found[at()]);
      else if (event.key === "Escape") {
        // the menu's, not a dialog's around the editor
        event.stopPropagation();
        const { view } = editor()!;
        view.dispatch(view.state.tr.setMeta(slashKey, slash()!.from));
      } else return false;
      return true;
    };
  // after the slash menu, whose attributes these are too
  createEffect(
    () => [editor(), attributes(), !props.disabled] as const,
    ([now, attributes, editable]) => {
      now?.setOptions({ editorProps: { ...now.options.editorProps, attributes } });
      now?.setEditable(editable, false);
    },
  );
  let $slash: HTMLElement | undefined;
  createEffect(
    () => matches().length > 0,
    (shown) => {
      if (!$slash || shown === $slash.matches(":popover-open")) return;
      if (shown) $slash.showPopover();
      else $slash.hidePopover();
    },
  );
  // formatting over selected text, while the text has focus
  let $selected: HTMLElement | undefined;
  const selected = createMemo(
    () => !props.disabled && !!read((now) => now.isFocused && selectedAt(now.state)),
  );
  createEffect(selected, (shown) => {
    if (!$selected || shown === $selected.matches(":popover-open")) return;
    if (shown) $selected.showPopover();
    else $selected.hidePopover();
  });
  // what the caret's in has its buttons below it, while the text has focus and nothing else is over it
  let $about: HTMLElement | undefined;
  createEffect(
    () => !!read((now) => now.isFocused) && !!about() && !selected() && !matches().length,
    (shown) => {
      if (!$about || shown === $about.matches(":popover-open")) return;
      if (shown) $about.showPopover();
      else $about.hidePopover();
    },
  );
  createEffect(at, (i) => {
    $slash?.querySelector(`#${slashId}-${i}`)?.scrollIntoView({ block: "nearest" });
  });

  return (
    <div inert={!ready()} class="flex flex-col max-h-160 text-sm">
      <div
        role="toolbar"
        aria-label={words.formatting}
        // the text keeps its focus while its buttons are clicked; a menu takes it, for its keys
        onMouseDown={(event) => {
          if (!(event.target as Element).closest("[aria-haspopup]")) event.preventDefault();
        }}
        class="shrink-0 flex items-center gap-6 border-b border-fl-fg/10"
      >
        {/* in a line, scrolled across where it's too narrow, with Insert fixed at its end; its padding below fits the scrollbar under its buttons */}
        <ScrollArea
          orientation="horizontal"
          class="flex-1 min-w-0"
          content="flex items-center gap-x-6 w-max px-2 py-3"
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
                  <Button pressed={style.active()} shortcut={style.shortcut} onClick={style.run}>
                    {style.label}
                  </Button>
                )}
              </For>
            </MenuItems>
          </Menu>
          {markGroups()}
          <div class={divided}>
            {toggle(words.bulletedList, "bulletList", [mod, "⇧", "8"], <ListUnorderedIcon />, () =>
              chain().toggleBulletList().run(),
            )}
            {toggle(words.numberedList, "orderedList", [mod, "⇧", "7"], <ListOrderedIcon />, () =>
              chain().toggleOrderedList().run(),
            )}
            {toggle(words.taskList, "taskList", [mod, "⇧", "9"], <ListCheckIcon />, () =>
              chain().toggleTaskList().run(),
            )}
          </div>
          <div class={divided}>
            {toggle(words.quote, "blockquote", [mod, "⇧", "B"], <QuoteIcon />, () =>
              chain().toggleBlockquote().run(),
            )}
            {toggle(words.codeBlock, "codeBlock", [mod, alt, "C"], <CodeSquareIcon />, () =>
              chain().toggleCodeBlock().run(),
            )}
            {/* put in, as it can't be undone as a toggle; not in another, which can't hold one */}
            <Button
              size="small"
              label={words.table}
              disabled={props.disabled || on("table")}
              onClick={insertTable}
            >
              <Icon>
                <TableMinimalisticIcon />
              </Icon>
            </Button>
          </div>
        </ScrollArea>
        {/* fixed at the end */}
        <div class="shrink-0 flex items-center py-3 pr-2">
          <Menu>
            <MenuTrigger size="small" disabled={props.disabled}>
              <Icon>
                <AddIcon />
              </Icon>
              {words.insert}
            </MenuTrigger>
            <MenuItems label={words.insert}>
              <For each={blocks()}>
                {(block) => (
                  <Button shortcut={block.shortcut} onClick={block.run} class={blockRowClass}>
                    <BlockRow block={block} />
                  </Button>
                )}
              </For>
            </MenuItems>
          </Menu>
        </div>
      </div>
      <ScrollArea class="min-h-0 rounded-b-[inherit]" content="relative">
        {/* over empty paragraphs alone, the line it's drawn as, not e.g. an empty code block */}
        <Show
          when={
            props.placeholder
            && ready()
            && (!editor()
              || read(({ state: { doc } }) =>
                doc.children.every((line) => line.type.name === "paragraph" && !line.content.size),
              ))
          }
        >
          <p
            aria-hidden="true"
            class="absolute inset-x-0 top-0 p-4 text-sm/relaxed text-fl-subtle pointer-events-none"
          >
            {props.placeholder}
          </p>
        </Show>
        <div ref={(el) => ($content = el)} />
      </ScrollArea>
      <Panel
        ref={(el) => ($slash = el)}
        id={`${slashId}-popup`}
        anchor={`--${slashId}`}
        trigger={() => $content.querySelector<HTMLElement>("[data-slash]") ?? undefined}
        manual
        class="min-w-56 max-h-80 open:flex flex-col"
      >
        <ScrollArea class="min-h-0">
          <ul id={`${slashId}-list`} role="listbox" aria-label={words.insert} class={listPad}>
            <For each={matches()}>
              {(block, i) => (
                <li
                  id={`${slashId}-${i()}`}
                  role="option"
                  aria-selected={at() === i() ? "true" : "false"}
                  // keeps focus in the text
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => choose(block)}
                  onPointerMove={() => setActive({ query: slash()?.query ?? "", at: i() })}
                  class={[rowClass, blockRowClass, at() === i() && activeRowClass]}
                >
                  <BlockRow block={block} />
                  <Show when={block.shortcut}>
                    {(keys) => <KbdGroup keys={keys()} class="ml-auto pl-6" />}
                  </Show>
                </li>
              )}
            </For>
          </ul>
        </ScrollArea>
      </Panel>
      <Panel
        ref={(el) => ($selected = el)}
        id={`${slashId}-selected-popup`}
        anchor={`--${slashId}-selected`}
        trigger={() => undefined}
        manual
        side="above"
      >
        {/* the text keeps its focus; the first group's line is clipped, as there's none before it */}
        <div
          role="toolbar"
          aria-label={words.formatting}
          onMouseDown={(event) => event.preventDefault()}
          class="flex items-center gap-x-6 px-2 py-1 overflow-hidden"
        >
          {markGroups()}
        </div>
      </Panel>
      <Panel
        ref={(el) => ($about = el)}
        id={`${slashId}-about-popup`}
        anchor={`--${slashId}-about`}
        trigger={() => undefined}
        manual
      >
        {/* the text keeps its focus */}
        <div
          role="toolbar"
          aria-label={words.formatting}
          onMouseDown={(event) => event.preventDefault()}
          class="flex items-center gap-1 px-2 py-1"
        >
          <Show when={about()} keyed>
            {(found) => {
              if (found.kind === "link")
                return (
                  <>
                    <a
                      href={found.href}
                      target="_blank"
                      rel="noreferrer"
                      class={[linkClass, "max-w-64 truncate px-1 mr-2"]}
                    >
                      {found.href}
                    </a>
                    <Button size="small" label={words.edit(words.link)} onClick={editLink}>
                      <Icon>
                        <PenIcon />
                      </Icon>
                    </Button>
                    <Button
                      size="small"
                      label={words.remove(words.link.toLowerCase())}
                      onClick={() => chain().extendMarkRange("link").unsetLink().run()}
                    >
                      <Icon>
                        <UnlinkMinimalisticIcon />
                      </Icon>
                    </Button>
                  </>
                );
              const name = found.node.type.name,
                label = settingsOf(name).label;
              return (
                <>
                  <Show when={configurable(name)}>
                    <Button
                      size="small"
                      label={words.edit(label)}
                      onClick={() => configure(found.node, found.pos)}
                    >
                      <Icon>
                        <PenIcon />
                      </Icon>
                    </Button>
                  </Show>
                  <Button
                    size="small"
                    label={words.remove(label.toLowerCase())}
                    onClick={() =>
                      chain()
                        .deleteRange({ from: found.pos, to: found.pos + found.node.nodeSize })
                        .run()
                    }
                  >
                    <Icon>
                      <TrashBinMinimalisticIcon />
                    </Icon>
                  </Button>
                </>
              );
            }}
          </Show>
        </div>
      </Panel>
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
