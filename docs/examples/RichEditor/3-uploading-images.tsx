import { RichEditor } from "@dragonwocky/float";

// stands in for storing it on a server
const upload = async (file: File) => URL.createObjectURL(file);

export default function UploadingImages() {
  return <RichEditor label="Post" upload={upload} />;
}
