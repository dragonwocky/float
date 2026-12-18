import { CodeEditor, Editor } from "@dragonwocky/float";
import type { ShjLanguages } from "rangi";
import { createSignal } from "solid-js";

// rules of a pattern and the token type it's coloured as, as rangi's own languages are; each
// needs the g flag, as rangi steps through the code with it, and hangs without it
const languages: ShjLanguages = {
  env: [
    [/#.*/g, "cmnt"],
    [/^[A-Z_][A-Z0-9_]*(?==)/gm, "var"],
    [/(?<==).*/g, "str"],
  ],
};

// short enough to go without line numbers, and with nothing indented to dot
export default function YourOwnLanguage() {
  const [vars, setVars] = createSignal("# where the app is served\nAPP_URL=https://example.com\n");
  return (
    <Editor label="Environment variables" hint="One to a line, as NAME=value.">
      <CodeEditor
        lang="env"
        languages={languages}
        value={vars()}
        setValue={setVars}
        lineNumbers={false}
      />
    </Editor>
  );
}
