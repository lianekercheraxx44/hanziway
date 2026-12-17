// Publish many local files in a single GitHub commit (one deploy).
// Usage: node scripts/publish-batch.mjs <local1> <repo1> [<local2> <repo2> ...]
// Pairs of (local file, repo path). Uses the Git Data API so all files land together.
import { readFileSync } from 'node:fs';

const pairs = process.argv.slice(2);
if (pairs.length < 2 || pairs.length % 2 !== 0) {
  console.error('Usage: node scripts/publish-batch.mjs <local1> <repo1> [<local2> <repo2> ...]');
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
  throw new Error('No GitHub token found.');
}

const token = readToken();
const API = 'https://api.github.com';
const REPO = 'lianekercheraxx44/hanziway';
const branch = 'main';
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json',
};

async function req(path, options = {}) {
  const res = await fetch(`${API}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(`${path}: ${data.message ?? JSON.stringify(data)}`);
  return data;
}

// 1. Current branch head + base tree.
const ref = await req(`/repos/${REPO}/git/ref/heads/${branch}`);
const commitSha = ref.object.sha;
const baseCommit = await req(`/repos/${REPO}/git/commits/${commitSha}`);
const baseTree = baseCommit.tree.sha;

// 2. Create a blob for each file (base64).
const treeEntries = [];
for (let i = 0; i < pairs.length; i += 2) {
  const [localFile, repoPath] = [pairs[i], pairs[i + 1]];
  const content = readFileSync(localFile, 'utf8');
  const blob = await req(`/repos/${REPO}/git/blobs`, {
    method: 'POST',
    body: JSON.stringify({ content: Buffer.from(content, 'utf8').toString('base64'), encoding: 'base64' }),
  });
  treeEntries.push({ path: repoPath, mode: '100644', type: 'blob', sha: blob.sha });
  console.log(`  blob ${repoPath}`);
}

// 3. Create a tree on top of the base tree.
const tree = await req(`/repos/${REPO}/git/trees`, {
  method: 'POST',
  body: JSON.stringify({ base_tree: baseTree, tree: treeEntries }),
});

// 4. Create a single commit.
const message = process.env.COMMIT_MESSAGE || `content: expand grammar, reading and culture libraries`;
const newCommit = await req(`/repos/${REPO}/git/commits`, {
  method: 'POST',
  body: JSON.stringify({ message, tree: tree.sha, parents: [commitSha] }),
});

// 5. Move the branch pointer.
await req(`/repos/${REPO}/git/refs/heads/${branch}`, {
  method: 'PATCH',
  body: JSON.stringify({ sha: newCommit.sha, force: false }),
});

console.log(`Published ${treeEntries.length} files in commit ${newCommit.sha}`);
