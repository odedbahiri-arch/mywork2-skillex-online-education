import fs from "fs";
import path from "path";

function getPageContent(): string {
  const html = fs.readFileSync(
    path.join(process.cwd(), "index.html"),
    "utf-8"
  );

  // Extract body content between <body> and </body>
  const bodyStart = html.indexOf("<body>");
  const bodyEnd = html.indexOf("</body>");
  if (bodyStart === -1 || bodyEnd === -1) return "";

  let body = html.substring(bodyStart + "<body>".length, bodyEnd);

  // Remove all <script> tags and their content
  body = body.replace(/<script[\s\S]*?<\/script>/gi, "");

  // Remove orphaned <style> blocks that appear after page-wrap
  // (these are already in globals.css)
  const pageWrapEnd = body.lastIndexOf("</div>");
  if (pageWrapEnd !== -1) {
    const afterContent = body.substring(pageWrapEnd + "</div>".length);
    const beforeContent = body.substring(0, pageWrapEnd + "</div>".length);
    // Strip <style> blocks from the after-content area only
    const cleanedAfter = afterContent.replace(/<style[\s\S]*?<\/style>/gi, "");
    body = beforeContent + cleanedAfter;
  }

  // Fix image paths: images/ → /images/ (single-pass to avoid double-slash bug)
  // Matches "images/" only when NOT already preceded by "/" or another path prefix
  body = body.replace(/(?<!\/)images\//g, "/images/");

  // Strip inline style attributes that hide content (opacity:0, transforms)
  // These are Webflow IX2 initial states that would never animate without IX2 data
  body = body.replace(
    /\s*style="[^"]*opacity\s*:\s*0[^"]*"/gi,
    ""
  );
  body = body.replace(
    /\s*style="[^"]*translate3d[^"]*"/gi,
    ""
  );

  // Clean Webflow tracking attributes
  body = body.replace(/\s*data-wf-page-id="[^"]*"/g, "");
  body = body.replace(/\s*data-wf-element-id="[^"]*"/g, "");

  // Disable form submissions (demo site - forms must not submit anywhere)
  body = body.replace(/\s*method="[^"]*"/gi, "");
  body = body.replace(/\s*action="[^"]*"/gi, "");
  body = body.replace(/\s*data-name="[^"]*"/g, "");

  // Disable external links (href starting with http:// or https://)
  body = body.replace(
    /<a\s([^>]*?)href="https?:\/\/[^"]*"([^>]*?)>/gi,
    (match) => {
      return match
        .replace(/href="https?:\/\/[^"]*"/, 'href="#"')
        .replace(/\s*target="_blank"/, "");
    }
  );

  return body.trim();
}

export default function Home() {
  const content = getPageContent();

  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: content }} />;
}
