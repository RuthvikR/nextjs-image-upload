"use client";

import { useEffect, useRef } from "react";
import "quill/dist/quill.snow.css";

export default function TextEditor() {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      if (editorRef.current) {
        const Quill = (await import("quill")).default;
        new Quill(editorRef.current, {
          theme: "snow",
          placeholder: "Write here...",
        });
      }
    })();
  }, []);

  return <div ref={editorRef} style={{ height: "300px" }} />;
}
