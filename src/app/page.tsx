import fs from "node:fs";
import path from "node:path";

/**
 * Fallback renderer for "/".
 *
 * Primary path: next.config.ts rewrites "/" to /public/index.html, which is
 * served byte-for-byte as a static file (no React involved).
 *
 * This page only renders if that rewrite is ever bypassed. It reads the very
 * same /public/index.html, extracts the <body> content and renders it
 * verbatim, with the same stylesheet and script. One source of truth.
 */
export default function Home() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "public", "index.html"),
    "utf8",
  );

  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const body = bodyMatch ? bodyMatch[1] : "";

  return (
    <>
      {/* The static stylesheet — served directly by the rewrite in the
          primary path; linked here only for this fallback renderer. */}
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/styles.css" precedence="default" />
      <script defer src="/main.js" />
      <div dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
