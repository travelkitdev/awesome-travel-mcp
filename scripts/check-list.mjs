/**
 * Zero-dependency CI validator for `awesome-travel-mcp/README.md`.
 * Verifies:
 *  - Required COMMUNITY_ADDITIONS markers exist intact
 *  - Every entry link uses HTTPS (no insecure http:// links)
 *  - No duplicate MCP links across README.md
 *  - Every community addition bullet follows `- **[Name](https://...)** (...) — ...`
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const readmePath = resolve(process.cwd(), "README.md");
const content = readFileSync(readmePath, "utf8");
const errors = [];

if (
  !content.includes("<!-- COMMUNITY_ADDITIONS_START -->") ||
  !content.includes("<!-- COMMUNITY_ADDITIONS_END -->")
) {
  errors.push("Missing <!-- COMMUNITY_ADDITIONS_START --> or <!-- COMMUNITY_ADDITIONS_END --> markers.");
}

const lines = content.split("\n");
const seenUrls = new Set();
let entryCount = 0;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line.startsWith("- **[")) continue;
  entryCount++;

  const m = /^- \*\*\[([^\]]+)\]\(([^)]+)\)\*\*/.exec(line);
  if (!m) {
    errors.push(`Line ${i + 1}: malformed entry bullet.`);
    continue;
  }
  const url = m[2].trim();
  if (!url.startsWith("https://")) {
    errors.push(`Line ${i + 1}: URL must use https:// (got ${url}).`);
  }
  if (seenUrls.has(url)) {
    errors.push(`Line ${i + 1}: duplicate listing URL ${url}.`);
  }
  seenUrls.add(url);
}

if (entryCount < 50) {
  errors.push(`Expected at least 50 listed MCP servers, found ${entryCount}.`);
}

const communityBlock = /<!-- COMMUNITY_ADDITIONS_START -->([\s\S]*?)<!-- COMMUNITY_ADDITIONS_END -->/.exec(content);
if (communityBlock?.[1]) {
  for (const rawLine of communityBlock[1].split("\n")) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("<!--")) continue;
    if (!/^- \*\*\[[^\]]+\]\(https:\/\/[^)]+\)\*\*\s+\([^)]+\)(?:\s+`https:\/\/[^`]+`)?\s+—\s+.+/.test(trimmed)) {
      errors.push(`Community addition does not match required format: "${trimmed.slice(0, 100)}"`);
    }
  }
}

if (errors.length > 0) {
  for (const err of errors) console.error("ERROR:", err);
  process.exit(1);
}

console.log(`OK: validated ${entryCount} unique HTTPS Travel MCP listings in README.md.`);
