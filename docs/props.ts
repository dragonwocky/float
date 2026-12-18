import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import {
  API,
  SignatureKind,
  SymbolFlags,
  TypeFlags,
  type Symbol,
  type Type,
} from "typescript/unstable/sync";

type Prop = {
  name: string;
  type: string;
  default?: string;
  description: string;
  // where it's declared, for the docs build to point at one without a description
  file: string;
  start: number;
};

const root = resolve(import.meta.dirname, "..");

// a declaration's /** */ comment, as its text and its @default
const commentOf = (trivia: string) => {
  const block = /\/\*\*([\s\S]*?)\*\//.exec(trivia)?.[1];
  if (!block) return { description: "" };
  const lines = block
    .split("\n")
    .map((line) => line.replace(/^\s*\* ?/, "").trim())
    .filter(Boolean);
  const tag = lines.findIndex((line) => line.startsWith("@default"));
  return {
    description: (tag < 0 ? lines : lines.slice(0, tag)).join(" "),
    default: tag < 0 ? undefined : lines[tag].replace("@default", "").trim(),
  };
};

// inside a `declare module` block, which adds to another package's types
const augments = (source: string, pos: number) => {
  const at = source.lastIndexOf("declare module", pos);
  if (at < 0) return false;
  let depth = 0;
  for (let i = source.indexOf("{", at); i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}" && --depth === 0) return pos < i;
  }
  return false;
};

// what each component exported from float takes, read from its props' types and their doc
// comments: a prop declared outside float, e.g. ParentProps' children, is left out, and one
// declared twice, e.g. on Button's props and a ListRow's own, is read from the component's own.
// types: the types with a page of their own, whose fields are read as a component's props are
const readProps = (
  types: string[],
): { props: Record<string, Prop[]>; fields: Record<string, Prop[]> } => {
  const api = new API({ cwd: root }),
    project = api.updateSnapshot({ openProject: `${root}/tsconfig.json` }).getProjects()[0],
    checker = project.checker,
    entry = project.program.getSourceFile(`${root}/src/index.ts`)!,
    path = (file: string) => (file.startsWith("/") ? file : `/${file}`),
    text = (file: string) => readFileSync(path(file), "utf8"),
    all: Record<string, Prop[]> = {},
    fields: Record<string, Prop[]> = {};
  // a declaration's type, as it's written
  const written = (handle: { path: string; resolve(): unknown }) => {
    const node = handle.resolve() as { type?: { pos: number; end: number } } | undefined;
    return node?.type ? text(handle.path).slice(node.type.pos, node.type.end).trim() : "";
  };
  // each of a type's properties, as a prop; inside: whether a declaration is the type's own
  const propsOf = (props: readonly Symbol[], inside: (file: string, pos: number) => boolean) =>
    props.flatMap((prop) => {
      const nodes = prop.declarations
        .filter((handle) => handle.path.includes("/src/"))
        .map((handle) => ({ file: handle.path, node: handle.resolve()! }))
        // not an attribute float adds to every element, e.g. focusgroup
        .filter(({ file, node }) => !augments(text(file), node.pos));
      const own = nodes.find(({ file, node }) => inside(file, node.pos)) ?? nodes[0];
      if (!own) return [];
      const source = text(own.file),
        node = own.node as typeof own.node & { type?: { pos: number; end: number } },
        written = node.type ? source.slice(node.type.pos, node.type.end).trim() : "",
        trivia = source.slice(node.pos, node.getStart()),
        comment = commentOf(trivia);
      // as it's written, unless it's worked out, e.g. keyof typeof pads
      const shown =
        written && !written.includes("typeof")
          ? written.replace(/\s+/g, " ")
          : checker.typeToString(checker.getTypeOfSymbol(prop)!).replace(/ \| undefined$/, "");
      return [
        {
          name: prop.name,
          type: shown,
          default: comment.default,
          description: comment.description,
          file: path(own.file),
          start: node.getStart(),
        },
      ];
    });
  for (const exported of checker.getExportsOfModule(checker.getSymbolAtLocation(entry)!)) {
    // components are capitalised; functions such as toast are a utility's
    if (!/^[A-Z]/.test(exported.name)) continue;
    const component = checker.getAliasedSymbol(exported),
      type = checker.getTypeOfSymbol(component),
      [signature] = type ? checker.getSignaturesOfType(type, SignatureKind.Call) : [],
      param = signature && checker.getParameterType(signature, 0);
    if (!param) continue;
    const at = component.valueDeclaration,
      body = at?.resolve();
    const inside = (file: string, pos: number) =>
      !!at && !!body && file === at.path && pos >= body.pos && pos < body.end;
    // each member's of a union, e.g. a Button's link or button props, which aren't on both
    const members =
      param.flags & TypeFlags.Union ? (param as Type & { getTypes(): Type[] }).getTypes() : [param];
    const props = [
      ...new Map(
        members
          .flatMap((member) => checker.getPropertiesOfType(member))
          // not the other side's, marked never, e.g. a RichEditor's json beside its value
          .filter((p) => !p.declarations.some((handle) => written(handle) === "never"))
          .map((p) => [p.name, p]),
      ).values(),
    ];
    all[exported.name] = propsOf(props, inside);
  }
  // a type's fields, e.g. a Table's Column's
  for (const exported of checker.getExportsOfModule(checker.getSymbolAtLocation(entry)!)) {
    const declared = checker.getAliasedSymbol(exported);
    if (!types.includes(exported.name) || !(declared.flags & SymbolFlags.TypeAlias)) continue;
    const [at] = declared.declarations,
      body = at?.resolve();
    fields[exported.name] = propsOf(
      checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(declared)),
      (file, pos) => !!body && file === at.path && pos >= body.pos && pos < body.end,
    );
  }
  api.close();
  return { props: all, fields };
};

export { readProps, type Prop };
