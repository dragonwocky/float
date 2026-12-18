// read from float's types by the docs' Vite plugin
declare module "virtual:props" {
  const props: Record<string, import("./docs").Prop[]>;
  export default props;
  // each type's with a page, e.g. Column's
  export const fields: Record<string, import("./docs").Prop[]>;
}
