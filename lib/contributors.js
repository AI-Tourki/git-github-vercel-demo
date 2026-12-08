import fs from "fs";
import path from "path";

const CONTRIBUTORS_DIR = path.join(process.cwd(), "contributors");

/**
 * Reads all *.json files in /contributors safely so malformed student PRs
 * never break the Next.js production build on Vercel.
 */
export function getContributors() {
  if (!fs.existsSync(CONTRIBUTORS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(CONTRIBUTORS_DIR)
    .filter((file) => file.endsWith(".json") && !file.startsWith("_"));

  const items = [];

  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(CONTRIBUTORS_DIR, file), "utf8");
      const parsed = JSON.parse(raw);

      if (parsed && typeof parsed.name === "string" && parsed.name.trim()) {
        items.push({
          name: parsed.name.trim(),
          role:
            typeof parsed.role === "string" && parsed.role.trim()
              ? parsed.role.trim()
              : "Contributor",
          note:
            typeof parsed.note === "string" && parsed.note.trim()
              ? parsed.note.trim()
              : "Added via Pull Request!",
        });
      }
    } catch {
      // Skip malformed JSON files instead of failing the build.
    }
  }

  return items.sort((a, b) => {
    if (a.name === "Salmanisco") return -1;
    if (b.name === "Salmanisco") return 1;
    return a.name.localeCompare(b.name);
  });
}
