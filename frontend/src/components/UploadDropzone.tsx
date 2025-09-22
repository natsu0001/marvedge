// components/UploadDropzone.tsx
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";

export default function UploadDropzone({ onUploaded }: { onUploaded: (url: string) => void }) {
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    const fd = new FormData();
    fd.append("file", file);
    const res = await axios.post("/api/uploads/image", fd, { headers: { "Content-Type": "multipart/form-data" }});
    onUploaded(res.data.url);
  }, [onUploaded]);

  const { getRootProps, getInputProps } = useDropzone({ onDrop });
  return (
    <div {...getRootProps()} className="p-4 border-dashed border-2">
      <input {...getInputProps()} />
      <p>Drag & drop screenshot or click to upload</p>
    </div>
  );
}
