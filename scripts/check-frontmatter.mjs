import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

function* skillFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* skillFiles(path);
    else if (entry.name === "SKILL.md") yield path;
  }
}

const failures = [];
let count = 0;

for (const file of skillFiles(join(root, "skills"))) {
  count++;
  const where = relative(root, file);
  const content = readFileSync(file, "utf8");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    failures.push(`${where}: missing YAML frontmatter block`);
    continue;
  }

  const frontmatter = match[1];
  if (!/^name:\s*\S+/m.test(frontmatter)) {
    failures.push(`${where}: missing \`name\` in frontmatter`);
  }
  if (!/^description:\s*\S+/m.test(frontmatter)) {
    failures.push(`${where}: missing \`description\` in frontmatter`);
  }
}

if (count === 0) {
  failures.push("No SKILL.md files found under skills/");
}

const requiredFiles = [
  "skills/explain-repo/agents/openai.yaml",
  "skills/explain-repo/references/archetypes.md",
  "skills/explain-repo/references/output-template.md",
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
];

for (const relPath of requiredFiles) {
  if (!existsSync(join(root, relPath))) {
    failures.push(`Missing required file: ${relPath}`);
  }
}

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const plugin = JSON.parse(readFileSync(join(root, ".claude-plugin/plugin.json"), "utf8"));
const marketplace = JSON.parse(readFileSync(join(root, ".claude-plugin/marketplace.json"), "utf8"));

if (plugin.version !== pkg.version) {
  failures.push(`Version mismatch: package.json (${pkg.version}) vs plugin.json (${plugin.version})`);
}
if (marketplace.plugins?.[0]?.version !== pkg.version) {
  failures.push(
    `Version mismatch: package.json (${pkg.version}) vs marketplace.json (${marketplace.plugins?.[0]?.version})`,
  );
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Validated ${count} skill(s), references, and plugin manifests (v${pkg.version}).`);
