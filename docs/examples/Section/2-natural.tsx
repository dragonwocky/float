import { Section, Text } from "@dragonwocky/float";

// as tall as what's in them, scrolled past freely rather than snapped to
export default function Natural() {
  return (
    <>
      <Section title="Release notes" id="release-notes" natural>
        <Text>Faster search, and exports in CSV as well as JSON.</Text>
      </Section>
      <Section title="Known issues" id="known-issues" natural>
        <Text>Exports over 10,000 rows can time out; split them by date for now.</Text>
      </Section>
    </>
  );
}
