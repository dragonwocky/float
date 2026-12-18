import type { Doc } from "../client/docs";

export default {
  description: "A form's fields as plain JSON, and the values they're stored as.",
  summary:
    'Use it where fields are set by data rather than code, e.g. a content collection\'s config, or an EditorComponent\'s `props`. Draw them with SchemaFields; the form, saving it and where it\'s kept stay the app\'s.\n\nWrite a schema `as const satisfies Schema` for its value\'s type, `ValueOf<typeof schema>`. On a server, import it from `@dragonwocky/float/schema`, which needs no browser.\n\nA field is `{ type, label, hint?, optional? }`, and its type\'s own settings: `text` (`multiline`, `min`, `max`, `pattern`, `autocomplete`), `secret`, `number` (`min`, `max`, `step`, `control: "slider"`), `boolean` (`control: "checkbox"`), `choice` and `choices` (`options`, or given to SchemaFields by path; `control`), `tags` (`suggestions`, `strict`), `date` and `dates` (`time`, `min`, `max`), `time`, `colour`, `file` (`accept`, `multiple`), `code` (`lang`), `rich`, `group` (`fields`, a schema of its own, in a Fieldset), and `list` (`of`, `view: "table" | "list"`, `item`). Most take a `default`.\n\nEach is stored as its control gives it: a string, a number, a boolean, a string array for `choices`, `tags` and a `multiple` file, `{ from, to }` for `dates`, Comark for `rich`, an object for a `group` and an array of them for a `list`. A file is its address, from SchemaFields\' `upload`. An empty field is `null`.',
  imports:
    'import { blank, check, read, write, type Schema, type ValueOf } from "@dragonwocky/float/schema";',
  exports: [
    {
      name: "read",
      type: "(schema, stored) => { value, lost }",
      description:
        "What's stored, e.g. front matter, as the schema says it is: `\"2\"` is 2 for a number, and a missing field is null. `lost` says whether anything couldn't be read, e.g. a key the schema doesn't have.",
    },
    {
      name: "write",
      type: "(schema, value) => object",
      description: "A value to store, in the schema's order, without what's empty or its default.",
    },
    {
      name: "check",
      type: "(schema, value, words?) => Record<string, string>",
      description:
        "What's wrong, by each field's path, e.g. `items.2.price`: an empty field that isn't optional, and one outside its `min`, `max` or `pattern`. In English, or the `words` given, e.g. `useLocale()`.",
    },
    {
      name: "blank",
      type: "(schema) => value",
      description:
        "A new value: each field's default, a group's own, an empty list, and null for the rest.",
    },
    {
      name: "ValueOf",
      type: "ValueOf<typeof schema>",
      description: "A schema's value's type: an optional field's can be null.",
    },
  ],
} satisfies Doc;
