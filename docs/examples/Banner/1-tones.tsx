import Banner from "sparks/Banner";
import Stack from "sparks/Stack";

export default function Tones() {
  return (
    <Stack class="max-w-xl">
      <Banner title="Scheduled maintenance">
        The dashboard is read-only on Sunday from 2am to 4am.
      </Banner>
      <Banner tone="success" title="Domain verified">
        Mail sent from it is now signed, so it won't land in spam.
      </Banner>
      <Banner tone="warning" title="Your key expires in 3 days">
        Make a new one in settings before then, or requests with it will be refused.
      </Banner>
      <Banner tone="danger" title="Payment failed">
        Update your card to keep your projects running.
      </Banner>
    </Stack>
  );
}
