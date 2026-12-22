"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Starter } from "./sample";

export function Preview({
  files,
  card = false,
  title = "Component preview",
}: {
  files: Starter;
  card?: boolean;
  title?: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [app, setApp] = useState(files);
  useEffect(() => {
    const timer = setTimeout(() => {
      if (files.js !== app.js || files.component !== app.component)
        setApp(files);
      else frame.current?.contentWindow?.postMessage({ css: files.css }, "*");
    }, 300);
    return () => clearTimeout(timer);
  }, [files, app.js, app.component]);
  // User code stays in an inert JSON element until the isolated runtime compiles it.
  const html = useMemo(
    () => `<!doctype html><html><head>
 <meta charset="utf-8">
 <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-ace-runtime' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data: blob:; base-uri 'none'; form-action 'none'">
 <style>body{margin:0}#errors{position:fixed;inset:0;overflow:auto;margin:0;padding:24px;font:14px/1.6 monospace;white-space:pre-wrap;color:#ff9d9d;background:#241517}</style>
 <style id="styles"></style></head><body><div id="root"></div><pre id="errors" hidden role="alert"></pre>
 <script type="application/json" id="files">${JSON.stringify(app).replaceAll("<", "\\u003c")}</script>
 <script nonce="ace-runtime" src="/ace-preview.js"></script></body></html>`,
    [app],
  );
  return (
    <iframe
      ref={frame}
      title={title}
      sandbox="allow-scripts"
      referrerPolicy="no-referrer"
      className={
        card
          ? "block h-full w-full border-0 scheme-light"
          : "block h-full w-full border-0 bg-white"
      }
      srcDoc={html}
      onLoad={() =>
        frame.current?.contentWindow?.postMessage({ css: files.css }, "*")
      }
    />
  );
}
