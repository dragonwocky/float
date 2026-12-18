import { CloseIcon } from "@solar-icons/solid-v2/bold/close";
import { FileIcon } from "@solar-icons/solid-v2/bold/file";
import { UploadIcon } from "@solar-icons/solid-v2/bold/upload";
import { createEffect, createSignal, For, onCleanup, Show } from "solid-js";

import { useLocale } from "../locale";
import { dangerEdge } from "../styles";
import type { Class } from "../types";
import Button from "./Button";
import Field, { type FieldProps } from "./Field";
import Icon from "./Icon";

const sizeOf = (file: File, lang?: string) =>
  new Intl.NumberFormat(lang, { style: "unit", unit: "kilobyte", maximumFractionDigits: 0 }).format(
    Math.max(1, file.size / 1000),
  );

// whether a file is one the input accepts, as dropping skips the browser's own check:
// e.g. ".pdf, image/*". only a convenience: what's uploaded is checked where it's received
const accepts = (accept: string | undefined, file: File) =>
  !accept
  || accept.split(",").some((type) => {
    type = type.trim().toLowerCase();
    if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
    if (type.endsWith("/*")) return file.type.startsWith(type.slice(0, -1));
    return file.type === type;
  });

// files chosen by dropping them on it, or by clicking it to browse; a native file input,
// which is kept holding them, so a form submits them
export default function FileDrop(
  props: FieldProps & {
    /** The files chosen. */
    files: File[];
    /** Called as files are added or removed. */
    setFiles: (files: File[]) => void;
    /** The types it takes, e.g. "image/*,.pdf". Dropped files of other types are left out. */
    accept?: string;
    /** Takes any number, added to those already chosen, rather than one. */
    multiple?: boolean;
    /** `compact`: a button-sized zone, e.g. for a logo or an import, rather than a large one. */
    variant?: "compact";
    /** Fades it to half, and keeps the files chosen. */
    disabled?: boolean;
    /** The name its files are submitted with. */
    name?: string;
    /** On its wrapper. */
    class?: Class;
  },
) {
  const words = useLocale();
  const [over, setOver] = createSignal(false),
    add = (files: Iterable<File>) => {
      const kept = [...files].filter((file) => accepts(props.accept, file));
      if (!kept.length) return;
      props.setFiles(props.multiple ? [...props.files, ...kept] : kept.slice(0, 1));
    };
  let $input: HTMLInputElement | undefined;

  createEffect(
    () => props.files,
    (files) => {
      if (!$input) return;
      const transfer = new DataTransfer();
      for (const file of files) transfer.items.add(file);
      $input.files = transfer.files;
    },
  );

  return (
    <Field {...props}>
      {(control) => (
        <>
          <label
            for={control.id}
            data-bone
            onDragOver={(event) => {
              event.preventDefault();
              if (!props.disabled) setOver(true);
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) setOver(false);
            }}
            onDrop={(event) => {
              event.preventDefault();
              setOver(false);
              if (!props.disabled) add(event.dataTransfer?.files ?? []);
            }}
            class={[
              props.variant === "compact"
                ? "inline-flex items-center gap-2 h-10 px-4 rounded-md border border-dashed text-sm font-medium cursor-pointer"
                : "flex flex-col items-center gap-2 px-4 py-8 rounded-md border border-dashed text-center text-sm cursor-pointer",
              // tinted, unlike the fields around it, in either theme; darker hovered
              "bg-fl-hover not-has-disabled:hover:bg-fl-selected transition-colors",
              "has-disabled:opacity-50 has-disabled:cursor-default",
              // the input's focus, shown around the zone, as the input itself is hidden
              "has-focus-visible:outline-2 has-focus-visible:-outline-offset-1 outline-fl-accent",
              // dragged over, everything in it is coloured to read on the tint
              over()
                ? "border-fl-accent bg-fl-tint text-fl-on-tint **:text-fl-on-tint"
                : ["text-fl-muted", props.error ? dangerEdge : "border-fl-control"],
            ]}
          >
            <UploadIcon
              aria-hidden="true"
              class={`${props.variant === "compact" ? "size-4" : "size-5"} shrink-0 text-fl-subtle`}
            />
            <Show
              when={props.variant !== "compact"}
              fallback={<span class="text-fl-fg">{words.chooseFiles(!!props.multiple)}</span>}
            >
              <span>
                {words.dropFiles(!!props.multiple)}{" "}
                <span class="font-medium text-fl-fg underline underline-offset-2">
                  {words.browse}
                </span>
              </span>
            </Show>
            <input
              {...control}
              ref={(el) => ($input = el)}
              type="file"
              name={props.name}
              accept={props.accept}
              multiple={props.multiple}
              disabled={props.disabled}
              // what's chosen is added; the effect above puts the list back in the input
              onChange={(event) => add(event.currentTarget.files ?? [])}
              class="sr-only"
            />
          </label>
          <Show when={props.files.length}>
            <ul class="mt-3 flex flex-col gap-1.5">
              <For each={props.files}>
                {(file) => (
                  <li class="flex items-center gap-3 min-h-11 pl-1.5 pr-2 py-1.5 rounded-md border border-fl-border text-sm">
                    <Preview file={file} />
                    <span class="grow truncate">{file.name}</span>
                    <span class="shrink-0 text-xs tabular-nums text-fl-muted">
                      {sizeOf(file, words.lang)}
                    </span>
                    {/* kept as chosen while it's disabled */}
                    <Show when={!props.disabled}>
                      <Button
                        size="small"
                        label={words.remove(file.name)}
                        onClick={() => props.setFiles(props.files.filter((one) => one !== file))}
                      >
                        <Icon>
                          <CloseIcon />
                        </Icon>
                      </Button>
                    </Show>
                  </li>
                )}
              </For>
            </ul>
          </Show>
        </>
      )}
    </Field>
  );
}

// an image's thumbnail, or a file's icon in its place, the same size
function Preview(props: { file: File }) {
  if (!props.file.type.startsWith("image/"))
    return (
      <span class="flex items-center justify-center size-8 shrink-0 rounded-sm bg-fl-hover text-fl-subtle">
        <FileIcon aria-hidden="true" class="size-4" />
      </span>
    );
  // read from memory, and let go once the file is removed
  const url = URL.createObjectURL(props.file);
  onCleanup(() => URL.revokeObjectURL(url));
  return <img src={url} alt="" class="size-8 shrink-0 rounded-sm object-cover bg-fl-hover" />;
}
