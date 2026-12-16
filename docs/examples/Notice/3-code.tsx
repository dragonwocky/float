import { Code, Notice, Stack } from "@dragonwocky/float";

export default function CodeNotice() {
  return (
    <Stack class="max-w-xl">
      <Notice title="Add this key to your environment" bleed={true}>
        <Code
          lang="sh"
          filename="~/.bashrc"
          lineNumbers={false}
          value={'export API_KEY="key_7f3a"'}
        />
      </Notice>
    </Stack>
  );
}
