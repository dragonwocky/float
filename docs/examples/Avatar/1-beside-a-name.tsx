import Avatar from "sparks/Avatar";
import Stack from "sparks/Stack";
import Text from "sparks/Text";

export default function BesideAName() {
  return (
    <Stack>
      {/* A. E. Chalon's portrait of her, from 1840, in the public domain */}
      <Text>
        <Avatar name="Ada Lovelace" picture="/ada-lovelace.jpg" /> Ada Lovelace deployed web
      </Text>
      {/* a picture that fails to load leaves the initial */}
      <Text>
        <Avatar name="Grace Hopper" picture="/no-such-picture.png" /> Grace Hopper changed api's
        environment
      </Text>
      <Text>
        <Avatar name="Alan Turing" /> Alan Turing created the project
      </Text>
    </Stack>
  );
}
