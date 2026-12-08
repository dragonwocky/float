import { Code } from "@dragonwocky/sparks";
import type { ShjLanguages } from "rangi";

// rules of a pattern and the token type it's coloured as, as rangi's own languages are; each
// needs the g flag, as rangi steps through the code with it, and hangs without it
const languages: ShjLanguages = {
  env: [
    [/#.*/g, "cmnt"],
    [/^[A-Z_][A-Z0-9_]*(?==)/gm, "var"],
    [/(?<==).*/g, "str"],
  ],
};

export default function YourOwnLanguage() {
  return (
    <Code
      lang="env"
      languages={languages}
      filename=".env"
      code={"# where the app is served\nAPP_URL=https://example.com\nLOG_LEVEL=info"}
    />
  );
}
