// components/ScreenRecorder.tsx
import { useRef, useState } from "react";
import axios from "axios";

export default function ScreenRecorder({ onDone }: { onDone: (url: string) => void }) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [recording, setRecording] = useState(false);
  const chunksRef = useRef<Blob[]>([]);

  const start = async () => {
    // request screen capture
    const stream = await (navigator.mediaDevices as any).getDisplayMedia({ video: true, audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    mediaRecorderRef.current.ondataavailable = (e) => chunksRef.current.push(e.data);
    mediaRecorderRef.current.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      const fd = new FormData();
      fd.append("file", blob, "recording.webm");
      const res = await axios.post("/api/uploads/video", fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      onDone(res.data.url);
      chunksRef.current = [];
    };
    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stop = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  return (
    <div>
      {recording ? <button onClick={stop}>Stop</button> : <button onClick={start}>Start Recording</button>}
    </div>
  );
}
