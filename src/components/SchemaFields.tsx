import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { dynamic } from "@solidjs/web";
import { createSignal, For, Show, untrack, type Component } from "solid-js";

import { useLocale } from "../locale";
import type { EditorComponents } from "../rich";
import { blank, type FieldSpec, type Option, type Schema, type ValueOf } from "../schema";
import Button from "./Button";
import Checkbox from "./Checkbox";
import CodeEditor from "./CodeEditor";
import DateInput from "./DateInput";
import DateRangeInput from "./DateRangeInput";
import Dialog from "./Dialog";
import Editor from "./Editor";
import Fieldset from "./Fieldset";
import FileDrop from "./FileDrop";
import Icon from "./Icon";
import Input from "./Input";
import { ListRow } from "./List";
import ListEditor from "./ListEditor";
import Radios from "./Radios";
import RichEditor from "./RichEditor";
import SecretInput from "./SecretInput";
import Segmented from "./Segmented";
import Select from "./Select";
import Slider from "./Slider";
import Stack from "./Stack";
import Switch from "./Switch";
import TableEditor from "./TableEditor";
import TagInput from "./TagInput";
import Textarea from "./Textarea";
import TimeInput from "./TimeInput";

// what a control of your own is given, in place of the field SchemaFields would draw
type CustomField = {
  /** The field, as the schema has it. */
  spec: FieldSpec;
  /** Where it is in the value, e.g. "items.2.price". */
  path: string;
  /** Its value, or null while it's empty. */
  value: unknown;
  /** Called with its new value, or null once it's emptied. */
  setValue: (value: unknown) => void;
  /** Its error, from `errors`. */
  error?: string;
  /** Hides its label, in a TableEditor's cell, where it's this. */
  hideLabel?: boolean;
  /** Its label, which in a TableEditor's cell says which row. */
  label: string;
};

// what SchemaFields is given for its fields, handed down to each
type Shared = {
  /** What's wrong, by each field's path, e.g. from `check`, or the app's own. */
  errors?: Record<string, string>;
  /** A choice's options, by its path without items' numbers, e.g. `{ author: authors() }`. */
  options?: Record<string, Option[]>;
  /** The app's own check of a text field, by its path, e.g. that a slug is free. */
  validate?: Record<string, (value: string) => string | undefined>;
  /** A control of your own for a field, by its path, or for every field of a type. */
  fields?: Record<string, Component<CustomField>>;
  /** Stores a file field's file and gives its address; a rich field's images, too. */
  upload?: (file: File) => Promise<string>;
  /** A rich field's own components, as a RichEditor's. */
  components?: EditorComponents;
};

// a path without its items' numbers, e.g. "items.price" for "items.2.price", as options,
// validate and fields are given by
const pattern = (path: string) =>
  path
    .split(".")
    .filter((part) => !/^\d+$/.test(part))
    .join(".");

type Row = Record<string, unknown>;

const emptied = (value: unknown) =>
  value === "" || value === undefined || (Array.isArray(value) && !value.length) ? null : value;

// a schema's fields, in its order, each the field float has for its type: fill in a Form, or a
// Dialog, which owns their actions and saving
export default function SchemaFields<S extends Schema>(
  props: Shared & {
    /** Each field by its key: `{ type, label, hint?, optional?, … }`, as `schema` writes it. */
    schema: S;
    /** The value, e.g. `blank(schema)` for a new one, or `read(schema, stored).value`. */
    value: ValueOf<S>;
    /** Called with the whole value as any field changes. */
    setValue: (value: ValueOf<S>) => void;
  },
) {
  return <Fields {...props} path="" />;
}

function Fields(
  props: Shared & {
    schema: Schema;
    value: Record<string, unknown>;
    setValue: (value: any) => void;
    path: string;
  },
) {
  return (
    <Stack gap="group">
      <For each={Object.entries(props.schema)}>
        {([key, spec]) => (
          <FieldOf
            {...props}
            spec={spec}
            path={props.path + key}
            label={spec.label}
            value={props.value[key]}
            setValue={(value) => props.setValue({ ...props.value, [key]: value })}
          />
        )}
      </For>
    </Stack>
  );
}

function FieldOf(
  props: Shared & {
    spec: FieldSpec;
    path: string;
    label: string;
    hideLabel?: boolean;
    value: unknown;
    setValue: (value: unknown) => void;
  },
) {
  const spec = props.spec,
    shared = () => ({
      label: props.label,
      hideLabel: props.hideLabel,
      hint: spec.hint,
      optional: spec.optional,
      error: props.errors?.[props.path],
    }),
    set = (value: unknown) => props.setValue(emptied(value)),
    text = () => (props.value === null || props.value === undefined ? "" : `${props.value}`),
    custom = props.fields?.[pattern(props.path)] ?? props.fields?.[spec.type];
  if (custom) {
    const Own = dynamic(() => custom);
    return (
      <Own
        spec={spec}
        path={props.path}
        label={props.label}
        hideLabel={props.hideLabel}
        value={props.value}
        setValue={props.setValue}
        error={props.errors?.[props.path]}
      />
    );
  }
  switch (spec.type) {
    case "text":
      return spec.multiline ? (
        <Textarea
          {...shared()}
          required={!spec.optional}
          minlength={spec.min}
          maxlength={spec.max}
          validate={props.validate?.[pattern(props.path)]}
          value={text()}
          setValue={set}
        />
      ) : (
        <Input
          {...shared()}
          required={!spec.optional}
          minlength={spec.min}
          maxlength={spec.max}
          pattern={spec.pattern}
          autocomplete={spec.autocomplete as never}
          validate={props.validate?.[pattern(props.path)]}
          value={text()}
          setValue={set}
        />
      );
    case "secret":
      return <SecretInput {...shared()} required={!spec.optional} value={text()} setValue={set} />;
    case "number":
      return spec.control === "slider" ? (
        <Slider
          {...shared()}
          min={spec.min}
          max={spec.max}
          step={spec.step}
          value={(props.value as number | null) ?? spec.min ?? 0}
          setValue={set}
        />
      ) : (
        <Input
          {...shared()}
          type="number"
          required={!spec.optional}
          min={spec.min}
          max={spec.max}
          step={spec.step ?? "any"}
          value={text()}
          setValue={(value) => set(value === "" ? null : Number(value))}
        />
      );
    case "boolean":
      return spec.control === "checkbox" ? (
        <Checkbox {...shared()} checked={!!props.value} setChecked={props.setValue} />
      ) : (
        <Switch {...shared()} checked={!!props.value} setChecked={props.setValue} />
      );
    case "choice":
      return (
        <Choice
          {...props}
          spec={spec}
          choices={spec.options ?? props.options?.[pattern(props.path)] ?? []}
          shared={shared()}
        />
      );
    case "choices": {
      const options = () => spec.options ?? props.options?.[pattern(props.path)] ?? [],
        values = () => (props.value as string[] | null) ?? [];
      return spec.control === "checkboxes" ? (
        <Fieldset {...shared()}>
          <Stack gap="related">
            <For each={options()}>
              {(option) => (
                <Checkbox
                  label={option.label}
                  hint={option.description}
                  checked={values().includes(option.value)}
                  setChecked={(checked) =>
                    set(
                      checked
                        ? options()
                            .map((one) => one.value)
                            .filter((one) => one === option.value || values().includes(one))
                        : values().filter((one) => one !== option.value),
                    )
                  }
                />
              )}
            </For>
          </Stack>
        </Fieldset>
      ) : (
        <Select
          {...shared()}
          required={!spec.optional}
          options={options()}
          values={values()}
          setValues={set}
        />
      );
    }
    case "tags":
      return (
        <TagInput
          {...shared()}
          suggestions={spec.suggestions}
          strict={spec.strict}
          values={(props.value as string[] | null) ?? []}
          setValues={set}
        />
      );
    case "date":
      return (
        <DateInput
          {...shared()}
          time={spec.time}
          min={spec.min}
          max={spec.max}
          value={(props.value as string | null) ?? undefined}
          setValue={set}
        />
      );
    case "dates": {
      const dates = () =>
          (props.value as { from: string; to: string } | null) ?? { from: "", to: "" },
        setDates = (from: string, to: string) => set(from || to ? { from, to } : null);
      return (
        <DateRangeInput
          {...shared()}
          time={spec.time}
          min={spec.min}
          max={spec.max}
          from={dates().from || undefined}
          to={dates().to || undefined}
          setFrom={(from) => setDates(from ?? "", dates().to)}
          setTo={(to) => setDates(dates().from, to ?? "")}
        />
      );
    }
    case "time":
      return (
        <TimeInput
          {...shared()}
          required={!spec.optional}
          min={spec.min}
          max={spec.max}
          value={(props.value as string | null) ?? undefined}
          setValue={set}
        />
      );
    case "colour":
      return <Input {...shared()} type="color" value={text() || "#000000"} setValue={set} />;
    case "file":
      return <FileField {...props} spec={spec} shared={shared()} />;
    case "code":
      return (
        <Editor {...shared()}>
          <CodeEditor name={props.label} lang={spec.lang} value={text()} setValue={set} />
        </Editor>
      );
    case "rich":
      return (
        <Editor {...shared()}>
          <RichEditor
            name={props.label}
            components={props.components}
            upload={props.upload}
            value={text()}
            setValue={set}
          />
        </Editor>
      );
    case "group":
      return (
        <Fieldset {...shared()}>
          <Fields
            {...props}
            schema={spec.fields}
            path={`${props.path}.`}
            value={(props.value as Record<string, unknown> | null) ?? blank(spec.fields)}
          />
        </Fieldset>
      );
    case "list":
      return spec.view === "table" ? (
        <TableList {...props} spec={spec} shared={shared()} />
      ) : (
        <DialogList {...props} spec={spec} shared={shared()} />
      );
  }
}

type FieldPropsOf<T extends FieldSpec["type"]> = Shared & {
  spec: Extract<FieldSpec, { type: T }>;
  path: string;
  label: string;
  value: unknown;
  setValue: (value: unknown) => void;
  shared: { label: string; hideLabel?: boolean; hint?: string; optional?: boolean; error?: string };
};

// Radios for a few options, all in view, and a Select for more, as the docs advise
function Choice(props: FieldPropsOf<"choice"> & { choices: Option[] }) {
  const words = useLocale(),
    value = () => (props.value as string | null) ?? undefined,
    set = (value: string) => props.setValue(value || null),
    control = props.spec.control ?? (props.choices.length <= 5 ? "radios" : "select");
  if (control === "radios")
    return <Radios {...props.shared} options={props.choices} value={value()} setValue={set} />;
  if (control === "segmented")
    return <Segmented {...props.shared} options={props.choices} value={value()} setValue={set} />;
  return (
    <Select
      {...props.shared}
      options={
        props.spec.optional ? [{ value: "", label: words.none }, ...props.choices] : props.choices
      }
      required={!props.spec.optional}
      placeholder={props.spec.optional ? undefined : words.choose}
      value={value() ?? ""}
      setValue={set}
    />
  );
}

// files stored as they're chosen, by the app's upload, which gives each one's address
function FileField(props: FieldPropsOf<"file">) {
  const words = useLocale(),
    [files, setFiles] = createSignal<File[]>([]),
    [failed, setFailed] = createSignal(false),
    // each file's address, so those kept as others are added or removed aren't stored again
    addresses = new WeakMap<File, Promise<string>>(),
    store = (file: File) => {
      const address = addresses.get(file) ?? props.upload!(file);
      addresses.set(file, address);
      return address;
    },
    stored = () =>
      [props.value]
        .flat()
        .filter((one): one is string => typeof one === "string")
        .map((address) => decodeURIComponent(address.split("/").pop() ?? address));
  if (!props.upload) throw new Error(`SchemaFields needs upload for ${props.path}, a file field`);
  return (
    <FileDrop
      {...props.shared}
      hint={
        !files().length && stored().length
          ? [props.shared.hint, words.stored(stored().join(", "))].filter(Boolean).join(" ")
          : props.shared.hint
      }
      error={failed() ? words.uploadFailed : props.shared.error}
      accept={props.spec.accept}
      multiple={props.spec.multiple}
      files={files()}
      setFiles={async (chosen) => {
        setFiles(chosen);
        setFailed(false);
        if (!chosen.length) return props.setValue(null);
        try {
          const all = await Promise.all(
            chosen.map((file) =>
              store(file).catch((err) => {
                // tried again as the files next change
                addresses.delete(file);
                throw err;
              }),
            ),
          );
          // others were chosen, or it was removed, while it uploaded
          if (files() !== chosen) return;
          props.setValue(props.spec.multiple ? all : all[0]);
        } catch {
          if (files() === chosen) setFailed(true);
        }
      }}
    />
  );
}

// items of simple fields, a row each, edited in place
function TableList(props: FieldPropsOf<"list">) {
  const words = useLocale(),
    rows = () => (props.value as Row[] | null) ?? [],
    set = (rows: Row[]) => props.setValue(rows.length ? rows : null);
  return (
    <TableEditor<Row>
      {...props.shared}
      rows={rows()}
      setRows={set}
      columns={Object.entries(props.spec.of).map(([key, spec]) => ({
        label: spec.label,
        cell: (row, setRow, index) => (
          <FieldOf
            {...props}
            spec={spec}
            path={`${props.path}.${index}.${key}`}
            label={words.ofItem(spec.label, index + 1)}
            hideLabel
            value={row()[key]}
            setValue={(value) => setRow({ ...row(), [key]: value })}
          />
        ),
      }))}
      actions={
        <Button
          size="small"
          label={words.addTo(props.label)}
          onClick={() => set([...rows(), blank(props.spec.of)])}
        >
          <Icon>
            <AddIcon />
          </Icon>
        </Button>
      }
      rowActions={(_, index) => (
        <Button
          size="small"
          label={words.removeItem(index + 1)}
          onClick={() => set(rows().filter((_, at) => at !== index))}
        >
          <Icon>
            <TrashBinMinimalisticIcon />
          </Icon>
        </Button>
      )}
    />
  );
}

// items of any fields, a row each, named by their `item` field, edited in a Dialog
function DialogList(props: FieldPropsOf<"list">) {
  const words = useLocale(),
    rows = () => (props.value as Row[] | null) ?? [],
    set = (rows: Row[]) => props.setValue(rows.length ? rows : null),
    // the item open, by its index, or past the end for a new one
    [editing, setEditing] = createSignal<{ index: number; draft: Row }>(),
    name = (item: Row, index: number) => {
      const named = props.spec.item && item[props.spec.item];
      return typeof named === "string" && named ? named : words.item(index + 1);
    };
  return (
    <>
      <ListEditor<Row>
        {...props.shared}
        items={rows()}
        setItems={set}
        actions={
          <Button
            size="small"
            onClick={() => setEditing({ index: rows().length, draft: blank(props.spec.of) })}
          >
            <Icon>
              <AddIcon />
            </Icon>
            {words.addTo(props.label)}
          </Button>
        }
      >
        {(item, index) => (
          <ListRow onClick={() => setEditing({ index: index(), draft: { ...item() } })}>
            {name(item(), index())}
          </ListRow>
        )}
      </ListEditor>
      <Show when={editing()}>
        {(open) => {
          const [draft, setDraft] = createSignal(untrack(() => open().draft)),
            existing = untrack(() => open().index < rows().length);
          return (
            <Dialog
              open
              title={existing ? words.edit(name(draft(), open().index)) : words.addTo(props.label)}
              onClose={() => setEditing()}
              onSubmit={() => {
                const { index } = open();
                set(
                  existing
                    ? rows().map((one, at) => (at === index ? draft() : one))
                    : [...rows(), draft()],
                );
                return true;
              }}
              actions={
                <>
                  <Show when={existing}>
                    <Button
                      variant="danger"
                      label={words.removeItem(open().index + 1)}
                      onClick={() => {
                        set(rows().filter((_, at) => at !== open().index));
                        setEditing();
                      }}
                      class="mr-auto"
                    >
                      <Icon>
                        <TrashBinMinimalisticIcon />
                      </Icon>
                    </Button>
                  </Show>
                  <Button type="reset">{words.cancel}</Button>
                  <Button variant="accent" type="submit">
                    {words.save}
                  </Button>
                </>
              }
            >
              <Fields
                {...props}
                schema={props.spec.of}
                path={`${props.path}.${open().index}.`}
                value={draft()}
                setValue={setDraft}
              />
            </Dialog>
          );
        }}
      </Show>
    </>
  );
}

export { type CustomField };
