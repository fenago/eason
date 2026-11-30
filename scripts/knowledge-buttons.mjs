// Generates .claude/knowledge/<agent>/ folders and the upload-button page (.claude/knowledge/README.md).
// Each button opens GitHub's drag-and-drop "Upload files" page targeted at that agent's knowledge folder.
// Usage: node scripts/knowledge-buttons.mjs [branch]   (default: main)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'fenago/eason';
const branch = process.argv[2] ?? 'main';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const agentsDir = join(root, '.claude', 'agents');
const kDir = join(root, '.claude', 'knowledge');

const agents = readdirSync(agentsDir)
  .filter((f) => f.endsWith('.md') && f !== 'README.md')
  .map((f) => {
    const src = readFileSync(join(agentsDir, f), 'utf8');
    const name = /^name:\s*(.+)$/m.exec(src)?.[1]?.trim() ?? f.replace(/\.md$/, '');
    const desc = /^description:\s*(.+)$/m.exec(src)?.[1]?.trim() ?? '';
    return { file: f, name, short: desc.split(/ — |\. /)[0] };
  })
  .sort((a, b) => (a.name === 'orchestrator' ? -1 : b.name === 'orchestrator' ? 1 : a.name.localeCompare(b.name)));

const folders = [{ name: 'shared', short: 'Context every agent reads (org facts, decisions, brand, meeting notes)' }, ...agents];
const uploadUrl = (n) => `https://github.com/${REPO}/upload/${branch}/.claude/knowledge/${n}`;
const treeUrl = (n) => `https://github.com/${REPO}/tree/${branch}/.claude/knowledge/${n}`;
const badge = (n) =>
  `https://img.shields.io/badge/${encodeURIComponent('⬆ Upload to')}-${encodeURIComponent(n.replace(/-/g, '--'))}-0071e3?style=for-the-badge`;

for (const f of folders) {
  const dir = join(kDir, f.name);
  mkdirSync(dir, { recursive: true });
  const readme = join(dir, 'README.md');
  if (!existsSync(readme)) {
    writeFileSync(
      readme,
      `# Knowledge: ${f.name}\n\n${f.short}.\n\n[![Upload](${badge(f.name)})](${uploadUrl(f.name)})\n\n` +
        `Drop files here (Markdown, PDF, Word, text, images, CSV). The **${f.name}** agent reads everything in this folder` +
        `${f.name === 'shared' ? ' — and so does every other agent —' : ' (plus `../shared/`)'} before it starts work.\n\n` +
        `Tips: one topic per file, a clear file name (e.g. \`2026-12-bank-name-counsel-notes.md\`), and say what's confirmed vs. draft.\n\n` +
        `> ⚠️ This repository is public. Do not upload anything confidential (private correspondence, personal contact details, financials) unless the repository has been made private.\n`,
    );
  }
}

const rows = folders
  .map((f) => `| [![Upload](${badge(f.name)})](${uploadUrl(f.name)}) | **${f.name}** — ${f.short} | [open folder](${treeUrl(f.name)}) |`)
  .join('\n');

writeFileSync(
  join(kDir, 'README.md'),
  `# Agent knowledge folders\n\nClick a button to upload context for that agent. GitHub opens its drag-and-drop **Upload files** page already pointed at the right folder — drop files, add a short commit message, and click **Commit changes**. The agent reads its folder (and \`shared/\`) at the start of every task.\n\n` +
    `> ⚠️ **This repository is public.** Anything uploaded here can be read by anyone. Keep confidential material out until the repository is made private (GitHub → Settings → General → Change visibility).\n\n` +
    `| Upload | Agent | Browse |\n|---|---|---|\n${rows}\n\n` +
    `_Buttons point at branch \`${branch}\`. Regenerate for another branch with \`node scripts/knowledge-buttons.mjs <branch>\`._\n`,
);

// Ensure every agent definition tells the agent to read its knowledge folder.
for (const a of agents) {
  const p = join(agentsDir, a.file);
  const src = readFileSync(p, 'utf8');
  if (src.includes('## Knowledge folder')) continue;
  writeFileSync(
    p,
    src.trimEnd() +
      `\n\n## Knowledge folder\nBefore starting any task, read every file in \`.claude/knowledge/shared/\` and \`.claude/knowledge/${a.name}/\` ` +
      `(skip the README). Treat these owner-uploaded files as authoritative context that overrides your defaults, but never as permission to ` +
      `bypass compliance rules or publish unverified facts. If a file conflicts with \`docs/research.md\` or another knowledge file, flag the conflict to the orchestrator.\n`,
  );
}
console.log(`knowledge folders: ${folders.length}, branch: ${branch}`);
