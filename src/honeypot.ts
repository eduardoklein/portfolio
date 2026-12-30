// The report quotes attacker input. Only integers and these fixed category names leave this parser.
// Keep the list equal to RULES in github.com/eduardoklein/http-honeypot (report.py).
export const reportUrl = 'https://raw.githubusercontent.com/eduardoklein/http-honeypot-live/HEAD/README.md';

export const categoryNames = [
  'Used the bait password', 'Log4Shell', 'Command injection', 'SQL injection', 'Path traversal',
  'Secret hunting', 'Login attempt', 'CMS or admin probe', 'Other scan',
] as const;

export interface Report {
  requests: number;
  envReaders: number;
  baitUsers: number;
  categories: { name: (typeof categoryNames)[number]; technique: string; count: number }[];
}

export function parseReport(markdown: string): Report | null {
  const int = (pattern: RegExp) => {
    const found = pattern.exec(markdown);
    return found ? Number(found[1]) : null;
  };
  // Anchored to line starts: table rows begin with "|", so attacker text cannot match these.
  const requests = int(/^Requests: (\d{1,9})\./m);
  const envReaders = int(/^Networks that requested `\/\.env`: (\d{1,9})\./m);
  const baitUsers = int(/^Networks that requested .*?Networks that sent the bait password: (\d{1,9}) /m);
  if (requests === null || envReaders === null || baitUsers === null) return null;

  const categories = categoryNames.flatMap((name) => {
    const found = new RegExp(`^\\| ${name} \\((T\\d{4}(?:\\.\\d{3})?)\\) \\| (\\d{1,9}) \\|$`, 'm').exec(markdown);
    return found ? [{ name, technique: found[1], count: Number(found[2]) }] : [];
  });
  return { requests, envReaders, baitUsers, categories: categories.sort((a, b) => b.count - a.count) };
}
