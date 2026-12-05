import Notice from "sparks/Notice";
import Stack from "sparks/Stack";

export default function Tones() {
  return (
    <Stack class="max-w-xl">
      <Notice tone="neutral" title="Viewing as a guest">
        Sign in to save your changes.
      </Notice>
      <Notice title="Scheduled maintenance">
        The dashboard is read-only on Sunday from 2am to 4am.
      </Notice>
      <Notice tone="success" title="Domain verified">
        Mail sent from it is now signed, so it won't land in spam.
      </Notice>
      <Notice tone="warning" title="Your key expires in 3 days">
        Make a new one in settings before then, or requests with it will be refused.
      </Notice>
      <Notice tone="danger" title="Payment failed">
        Update your card to keep your projects running.
      </Notice>
    </Stack>
  );
}
