import type { Doc } from "../client/docs";

export default {
  description: "What your own control is given, in place of a field SchemaFields would draw.",
  summary:
    "Give SchemaFields' `fields` a component of yours by a field's path, or for every field of a type, e.g. `{ colour: BrandColour }`. Draw it in a Field, with its `label`, `hideLabel`, `hint` and `error`.",
  imports: 'import type { CustomField } from "@dragonwocky/float";',
} satisfies Doc;
