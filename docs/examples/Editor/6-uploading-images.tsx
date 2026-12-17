import { Editor } from "@dragonwocky/float";

// stands in for storing it on a server
const upload = async (file: File) => URL.createObjectURL(file);

export default function UploadingImages() {
  return <Editor mode="rich" label="Post" upload={upload} />;
}
