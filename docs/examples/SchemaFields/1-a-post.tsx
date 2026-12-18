import {
  blank,
  Button,
  check,
  Code,
  Form,
  type Schema,
  SchemaFields,
  Stack,
  useLocale,
  type ValueOf,
  write,
} from "@dragonwocky/float";
import { createSignal } from "solid-js";

// plain JSON, e.g. from a collection's config
const post = {
  title: { type: "text", label: "Title" },
  slug: {
    type: "text",
    label: "Slug",
    hint: "Lowercase letters and dashes.",
    pattern: "[a-z\\-]+",
  },
  author: { type: "choice", label: "Author" },
  tags: { type: "tags", label: "Tags", optional: true, suggestions: ["release", "guide"] },
  published: { type: "date", label: "Published", optional: true },
  draft: { type: "boolean", label: "Draft", default: true },
  links: {
    type: "list",
    label: "Links",
    view: "table",
    optional: true,
    of: {
      label: { type: "text", label: "Label" },
      href: { type: "text", label: "Address" },
    },
  },
} as const satisfies Schema;

// what's stored, as it's saved, beside the form
export default function APost() {
  const words = useLocale(),
    [value, setValue] = createSignal<ValueOf<typeof post>>({ ...blank(post), title: "Hello" }),
    [errors, setErrors] = createSignal<Record<string, string>>({});
  return (
    <Stack orientation="horizontal" gap="group" align="start">
      <Form
        onSubmit={() => {
          setErrors(check(post, value(), words));
          return !Object.keys(errors()).length;
        }}
        actions={
          <Button variant="accent" type="submit">
            Save
          </Button>
        }
        class="grow basis-96"
      >
        <SchemaFields
          schema={post}
          value={value()}
          setValue={setValue}
          errors={errors()}
          // the app's own, by the field's path
          options={{
            author: [
              { value: "ada", label: "Ada Lovelace" },
              { value: "grace", label: "Grace Hopper" },
            ],
          }}
        />
      </Form>
      <Code
        name="post.json"
        lang="json"
        value={JSON.stringify(write(post, value()), null, 2)}
        class="grow basis-64"
      />
    </Stack>
  );
}
