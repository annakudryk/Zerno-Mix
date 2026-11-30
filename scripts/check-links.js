const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const pages = ["index.html", "constructor.html", "catalog.html", "contacts.html"];
const localOrigin = "https://local.invalid";
const vercelRuntimePath = "/_vercel/insights/script.js";
let checkedReferences = 0;
const errors = [];

function getLocalPath(reference, page) {
  let url;
  try {
    url = new URL(reference, `${localOrigin}/${page}`);
  } catch {
    return null;
  }

  if (url.origin !== localOrigin || url.protocol !== "https:") {
    return null;
  }

  if (url.pathname === vercelRuntimePath) {
    return null;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return null;
  }

  return path.resolve(root, pathname.replace(/^\/+/, ""));
}

for (const page of pages) {
  const pagePath = path.join(root, page);
  if (!fs.existsSync(pagePath)) {
    errors.push(`${page}: HTML page does not exist`);
    continue;
  }

  const html = fs.readFileSync(pagePath, "utf8");
  const tags = html.match(/<[a-z][^>]*>/gi) || [];
  for (const tag of tags) {
    const attributes = [
      ...tag.matchAll(/\b(href|src|action|poster|data-src|srcset)\s*=\s*(["'])(.*?)\2/gi),
    ];

    for (const [, attribute, , value] of attributes) {
      const references =
        attribute.toLowerCase() === "srcset"
          ? value.split(",").map((candidate) => candidate.trim().split(/\s+/)[0])
          : [value.trim()];

      for (const reference of references) {
        if (!reference) {
          continue;
        }

        const localPath = getLocalPath(reference, page);
        if (!localPath) {
          continue;
        }

        checkedReferences += 1;
        if (!fs.existsSync(localPath)) {
          errors.push(`${page}: missing local file "${reference}"`);
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Checked ${checkedReferences} local file references across ${pages.length} pages.`);
}
