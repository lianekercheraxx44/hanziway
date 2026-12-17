// Publish a content file to the GitHub repo via the REST API.
// Usage: node scripts/publish.mjs <local-file> <repo-path>
// Requires GITHUB_TOKEN env var; falls back to .git-credentials in project root.
import { readFileSync } from 'node:fs';

const [localFile, repoPath, message] = process.argv.slice(2);
if (!localFile || !repoPath) {
  console.error('Usage: node scripts/publish.mjs <local-file> <repo-path> [commit-message]');
  process.exit(1);
}

function readToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    const lines = readFileSync('.git-credentials', 'utf8').split('\n');
    for (const line of lines) {
      const m = line.match(/https:\/\/[^:]+:([^@]+)@github\.com/);
      if (m) return decodeURIComponent(m[1]);
    }
  } catch {}
  throw new Error('No GitHub token found. Set GITHUB_TOKEN or provide .git-credentials.');
}

const token = readToken();
const API = 'https://api.github.com';
const REPO = 'lianekercheraxx44/hanziway';
const content = readFileSync(localFile, 'utf8');
const branch = 'main';
const commitMessage = message || `content: publish ${repoPath.split('/').pop()}`;
const b64 = Buffer.from(content, 'utf8').toString('base64');

const headers = {
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json',
};

let sha;
try {
  const res = await fetch(`${API}/repos/${REPO}/contents/${repoPath}?ref=${branch}`, { headers });
  if (res.ok) sha = (await res.json()).sha;
} catch (e) {
  console.error('Lookup failed:', e.message);
}

const body = JSON.stringify({ message: commitMessage, content: b64, branch, ...(sha ? { sha } : {}) });
const res = await fetch(`${API}/repos/${REPO}/contents/${repoPath}`, { method: 'PUT', headers, body });
const data = await res.json();
if (!res.ok) {
  console.error('Publish failed:', data.message ?? JSON.stringify(data));
  process.exit(1);
}
console.log(`Published ${repoPath} -> ${data.commit?.sha ?? 'ok'}`);
