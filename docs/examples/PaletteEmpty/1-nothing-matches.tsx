import { Link, Palette, PaletteEmpty, Text } from "@dragonwocky/float";

// finds nothing, to show what it says then
const search = () => [];

export default function NothingMatches() {
  return (
    <Palette search={search} label="Search help" placeholder="Search help..." class="max-w-lg">
      <PaletteEmpty>
        <Text size="small" tone="muted">
          Nothing yet. <Link href="#">Ask support</Link>
        </Text>
      </PaletteEmpty>
    </Palette>
  );
}
