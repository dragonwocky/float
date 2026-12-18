// a form's fields as plain JSON, e.g. in a collection's config or an editor component's props:
// which of float's fields to draw for each, and the value each is stored as. The app still owns
// the form, saving it, and where it's kept; anything that needs a function, e.g. a choice's
// options from a database, is given to SchemaFields by the field's path

type Option = { value: string; label: string; description?: string };

type Base = {
  /** Its field's label. */
  label: string;
  /** Under its field. */
  hint?: string;
  /**
   * Can be left empty, as `null`.
   * @default false
   */
  optional?: boolean;
};

type FieldSpec = Base
  & (
    | {
        type: "text";
        default?: string;
        /** A Textarea, rather than an Input. */
        multiline?: boolean;
        /** The fewest characters. */
        min?: number;
        /** The most characters. */
        max?: number;
        /** A regular expression it must match. */
        pattern?: string;
        /** What browsers can fill it with, e.g. "email". */
        autocomplete?: string;
      }
    | { type: "secret" }
    | {
        type: "number";
        default?: number;
        min?: number;
        max?: number;
        step?: number;
        /** @default "input" */
        control?: "input" | "slider";
      }
    | {
        type: "boolean";
        default?: boolean;
        /** A Switch applies at once, a Checkbox is saved with the form. @default "switch" */
        control?: "switch" | "checkbox";
      }
    | {
        type: "choice";
        /** Without them, they're given to SchemaFields by the field's path. */
        options?: Option[];
        default?: string;
        /** @default Radios for up to five options, a Select for more */
        control?: "radios" | "segmented" | "select";
      }
    | {
        type: "choices";
        options?: Option[];
        default?: string[];
        /** @default "select" */
        control?: "select" | "checkboxes";
      }
    | { type: "tags"; default?: string[]; suggestions?: string[]; strict?: boolean }
    | { type: "date"; default?: string; time?: boolean; min?: string; max?: string }
    | { type: "dates"; time?: boolean; min?: string; max?: string }
    | { type: "time"; default?: string; min?: string; max?: string }
    | { type: "colour"; default?: string }
    | { type: "file"; accept?: string; multiple?: boolean }
    | { type: "code"; default?: string; lang?: string }
    | { type: "rich"; default?: string }
    | {
        type: "group";
        /** Its own fields, a schema of their own, drawn in a Fieldset. */
        fields: Schema;
      }
    | {
        type: "list";
        of: Schema;
        /** A TableEditor of the items' fields, or a ListEditor that edits each in a Dialog. */
        view: "table" | "list";
        /** The field that names an item in a ListEditor's row. */
        item?: string;
      }
  );

// each field by its key, drawn in their order
type Schema = Record<string, FieldSpec>;

type Dates = { from: string; to: string };

type Stored<F extends FieldSpec> = F extends { type: "number" }
  ? number
  : F extends { type: "boolean" }
    ? boolean
    : F extends { type: "choices" | "tags" }
      ? string[]
      : F extends { type: "file"; multiple: true }
        ? string[]
        : F extends { type: "dates" }
          ? Dates
          : F extends { type: "group"; fields: infer S extends Schema }
            ? ValueOf<S>
            : F extends { type: "list"; of: infer S extends Schema }
              ? ValueOf<S>[]
              : string;

// a schema's value, e.g. `ValueOf<typeof post>` for one written `as const satisfies Schema`
type ValueOf<S extends Schema> = {
  -readonly [K in keyof S]: S[K] extends { optional: true } ? Stored<S[K]> | null : Stored<S[K]>;
};

// what check says is wrong, in the words of the app's Locale where SchemaFields draws them
const checkWords = {
  required: "Fill this in.",
  tooShort: (min: number) => `Use at least ${min} characters.`,
  tooLong: (max: number) => `Use at most ${max} characters.`,
  tooLow: (min: number) => `Use ${min} or more.`,
  tooHigh: (max: number) => `Use ${max} or less.`,
  noMatch: "Use the format asked for.",
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const strings = (value: unknown) =>
  Array.isArray(value) && value.every((one) => typeof one === "string")
    ? (value as string[])
    : undefined;

// a value as its field stores it, e.g. "2" as 2, or undefined if it can't be
const readOne = (field: FieldSpec, value: unknown): { value: unknown; lost: boolean } => {
  if (value === null || value === undefined) return { value: null, lost: false };
  const fail = { value: null, lost: true },
    known = (one: string) =>
      !("options" in field && field.options)
      || field.options.some((option) => option.value === one);
  switch (field.type) {
    case "number": {
      const number = typeof value === "string" && value.trim() ? Number(value) : value;
      return typeof number === "number" && !Number.isNaN(number)
        ? { value: number, lost: false }
        : fail;
    }
    case "boolean":
      if (value === "true" || value === "false") return { value: value === "true", lost: false };
      return typeof value === "boolean" ? { value, lost: false } : fail;
    case "choices":
    case "tags": {
      const all = strings(value);
      return all && all.every(known) ? { value: all, lost: false } : fail;
    }
    case "file":
      if (!field.multiple) break;
      return strings(value) ? { value, lost: false } : fail;
    case "dates":
      return isObject(value) && typeof value.from === "string" && typeof value.to === "string"
        ? { value: { from: value.from, to: value.to }, lost: false }
        : fail;
    case "group":
      return isObject(value) ? read(field.fields, value) : fail;
    case "list": {
      if (!Array.isArray(value) || !value.every(isObject)) return fail;
      const items = value.map((item) => read(field.of, item));
      return { value: items.map((item) => item.value), lost: items.some((item) => item.lost) };
    }
  }
  const text = typeof value === "number" || typeof value === "boolean" ? `${value}` : value;
  return typeof text === "string" && (field.type !== "choice" || known(text))
    ? { value: text, lost: false }
    : fail;
};

// what's stored, e.g. front matter or a component's Comark attributes, as the schema says it is:
// "2" is 2 for a number, a field that's missing is null, and lost says whether anything couldn't be
// read, e.g. a key the schema doesn't have, or a choice that isn't one of its options
const read = <S extends Schema>(
  schema: S,
  stored: Record<string, unknown>,
): { value: ValueOf<S>; lost: boolean } => {
  let lost = Object.keys(stored).some((key) => !Object.hasOwn(schema, key));
  const value = Object.fromEntries(
    Object.entries(schema).map(([key, field]) => {
      const one = readOne(field, stored[key]);
      lost ||= one.lost;
      return [key, one.value];
    }),
  );
  return { value: value as ValueOf<S>, lost };
};

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

const empty = (value: unknown) =>
  value === null
  || value === undefined
  || value === ""
  || (Array.isArray(value) && !value.length)
  || (isObject(value) && "from" in value && !value.from && !value.to);

// a value to store, in the schema's order, without what's empty or its field's default
const write = <S extends Schema>(schema: S, value: ValueOf<S>): Record<string, unknown> =>
  Object.fromEntries(
    Object.entries(schema).flatMap(([key, field]) => {
      let one: unknown = (value as Record<string, unknown>)[key];
      if (empty(one) || ("default" in field && same(one, field.default))) return [];
      if (field.type === "group") one = write(field.fields, one as ValueOf<Schema>);
      if (field.type === "list")
        one = (one as ValueOf<Schema>[]).map((item) => write(field.of, item));
      return [[key, one]];
    }),
  );

// as a pattern attribute matches, the whole value; one that's invalid is ignored, as browsers do
const matches = (pattern: string, value: string) => {
  try {
    return new RegExp(`^(?:${pattern})$`, "v").test(value);
  } catch {
    return undefined;
  }
};

// what's wrong with a value, by each field's path, e.g. "items.2.price": an empty field that
// isn't optional, and one outside its min, max or pattern
const check = <S extends Schema>(
  schema: S,
  value: ValueOf<S>,
  words: typeof checkWords = checkWords,
  within = "",
): Record<string, string> => {
  const errors: Record<string, string> = {};
  for (const [key, field] of Object.entries(schema)) {
    const path = within + key,
      one = (value as Record<string, unknown>)[key];
    if (field.type === "group" && isObject(one))
      Object.assign(errors, check(field.fields, one as ValueOf<Schema>, words, `${path}.`));
    else if (field.type === "list" && Array.isArray(one))
      one.forEach((item, index) =>
        Object.assign(errors, check(field.of, item, words, `${path}.${index}.`)),
      );
    if (empty(one)) {
      if (!field.optional && field.type !== "boolean") errors[path] = words.required;
      continue;
    }
    if (field.type === "text" && typeof one === "string") {
      if (field.min !== undefined && one.length < field.min)
        errors[path] = words.tooShort(field.min);
      else if (field.max !== undefined && one.length > field.max)
        errors[path] = words.tooLong(field.max);
      else if (field.pattern && matches(field.pattern, one) === false) errors[path] = words.noMatch;
    }
    if (field.type === "number" && typeof one === "number") {
      if (field.min !== undefined && one < field.min) errors[path] = words.tooLow(field.min);
      else if (field.max !== undefined && one > field.max) errors[path] = words.tooHigh(field.max);
    }
  }
  return errors;
};

// a new value: each field's default, a group's own, an empty list, and null for the rest
const blank = <S extends Schema>(schema: S): ValueOf<S> =>
  Object.fromEntries(
    Object.entries(schema).map(([key, field]) => [
      key,
      field.type === "group"
        ? blank(field.fields)
        : field.type === "list"
          ? []
          : "default" in field && field.default !== undefined
            ? field.default
            : null,
    ]),
  ) as ValueOf<S>;

export {
  blank,
  check,
  checkWords,
  read,
  write,
  type Dates,
  type FieldSpec,
  type Option,
  type Schema,
  type ValueOf,
};
