// Run: node scripts/check-honeypot.mjs (Node 22.18+).
import assert from 'node:assert/strict';
import { parseReport } from '../src/honeypot.ts';

const sample = `# Honeypot report

Requests: 3. Unreadable lines: 0.

Networks that requested \`/.env\`: 1. Networks that sent the bait password: 0 (none).

| Time (UTC) | Network | Method | Path | Category |
| x | y | \`GET\` | \`Requests: 999999.\` | Other scan |

| Category (ATT&CK) | Requests |
|---|---|
| Other scan (T1595) | 2 |
| Secret hunting (T1552.001) | 1 |
| <img src=x onerror=alert(1)> (T1595) | 50 |
`;
assert.deepEqual(parseReport(sample), {
  requests: 3,
  envReaders: 1,
  baitUsers: 0,
  categories: [
    { name: 'Other scan', technique: 'T1595', count: 2 },
    { name: 'Secret hunting', technique: 'T1552.001', count: 1 },
  ],
});
assert.equal(parseReport('<html>404</html>'), null);
console.log('honeypot parser: ok');
