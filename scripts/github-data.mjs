/**
 * Fetches two things from GitHub at build time and writes .data/github.json:
 *
 * - calendar: the contribution graph exactly as GitHub shows it to visitors
 *   (the public fragment the profile page loads). Browsers cannot fetch it
 *   from another site, so the build does.
 * - openSource: this year's contributions in public repositories (commits,
 *   pull requests, issues and reviews), from the GraphQL API. Needs
 *   GITHUB_TOKEN; in the deploy workflow that is the Actions token.
 *
 * A part is null when it cannot be fetched or does not look as expected, and
 * the site leaves out whatever depends on it. This script never fails the build.
 */
import { mkdir, writeFile } from "node:fs/promises";

const LOGIN = "akzarma";
const OUT = new URL("../.data/github.json", import.meta.url);
const TIMEOUT = 15_000;
const UA = "Mozilla/5.0 (compatible; portfolio-build)";

async function get(url, init = {}) {
  const res = await fetch(url, {
    ...init,
    signal: AbortSignal.timeout(TIMEOUT),
    headers: { "user-agent": UA, ...init.headers },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} from ${url}`);
  return res;
}

const toInt = (s) => Number(String(s).replace(/,/g, ""));

async function calendar() {
  const html = await (await get(`https://github.com/users/${LOGIN}/contributions`)).text();
  const head = html.match(/(\d[\d,]*)\s+contributions?\s+in\s+the\s+last\s+year/);
  if (!head) throw new Error("no total in the contribution graph");

  // Each day is a <td> with its date and level; its count is in the <tool-tip> that points at it.
  const tips = new Map([...html.matchAll(/<tool-tip\b[^>]*?\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)].map((m) => [m[1], m[2]]));
  const days = [...html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d\d-\d\d)"[^>]*>/g)].map((m) => {
    const id = m[0].match(/\bid="([^"]+)"/)?.[1];
    const level = Number(m[0].match(/\bdata-level="(\d)"/)?.[1]);
    const n = (tips.get(id) ?? "").match(/^\s*(No|\d[\d,]*) contributions? on /);
    return { date: m[1], level, count: n ? (n[1] === "No" ? 0 : toInt(n[1])) : NaN };
  });
  days.sort((a, b) => a.date.localeCompare(b.date));

  const total = toInt(head[1]);
  const sum = days.reduce((s, d) => s + d.count, 0);
  const valid = days.every((d) => d.level >= 0 && d.level <= 4 && Number.isInteger(d.count));
  if (days.length < 360 || !valid || sum !== total) {
    throw new Error(`unexpected graph (${days.length} days, sum ${sum}, total ${total})`);
  }
  return { total, days };
}

const QUERY = `query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      commitContributionsByRepository(maxRepositories: 100) {
        repository { isPrivate }
        contributions(first: 100) { nodes { commitCount } }
      }
      pullRequestContributionsByRepository(maxRepositories: 100) {
        repository { isPrivate owner { login } }
        contributions { totalCount }
      }
      issueContributionsByRepository(maxRepositories: 100) {
        repository { isPrivate }
        contributions { totalCount }
      }
      pullRequestReviewContributionsByRepository(maxRepositories: 100) {
        repository { isPrivate }
        contributions { totalCount }
      }
    }
  }
}`;

async function openSource() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not set");

  // The year so far; in January it has barely started, so last year in full.
  const now = new Date();
  const year = now.getUTCMonth() === 0 ? now.getUTCFullYear() - 1 : now.getUTCFullYear();
  const from = new Date(`${year}-01-01T00:00:00+05:30`);
  const end = new Date(`${year + 1}-01-01T00:00:00+05:30`);
  const to = now < end ? now : new Date(end.getTime() - 1000);

  const res = await get("https://api.github.com/graphql", {
    method: "POST",
    headers: { authorization: `bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login: LOGIN, from: from.toISOString(), to: to.toISOString() } }),
  });
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "));
  const c = json.data.user.contributionsCollection;

  // Public repositories only, whoever views them. Lists stop at 100 entries,
  // so these are lower bounds, which is how the site shows them (170+).
  const pub = (r) => r.repository && !r.repository.isPrivate;
  const sum = (list, f) => list.filter(pub).reduce((s, r) => s + f(r), 0);
  const commits = sum(c.commitContributionsByRepository, (r) => r.contributions.nodes.reduce((s, n) => s + n.commitCount, 0));
  const prs = sum(c.pullRequestContributionsByRepository, (r) => r.contributions.totalCount);
  const issues = sum(c.issueContributionsByRepository, (r) => r.contributions.totalCount);
  const reviews = sum(c.pullRequestReviewContributionsByRepository, (r) => r.contributions.totalCount);
  const others = c.pullRequestContributionsByRepository.filter((r) => pub(r) && r.repository.owner.login.toLowerCase() !== LOGIN);

  return {
    year,
    total: commits + prs + issues + reviews,
    prsToOthers: others.reduce((s, r) => s + r.contributions.totalCount, 0),
    otherProjects: others.length,
  };
}

const [cal, os] = await Promise.allSettled([calendar(), openSource()]);
const data = {
  fetchedAt: new Date().toISOString(),
  calendar: cal.status === "fulfilled" ? cal.value : null,
  openSource: os.status === "fulfilled" ? os.value : null,
};
if (cal.status === "rejected") console.warn(`github-data: no contribution graph (${cal.reason?.message ?? cal.reason})`);
if (os.status === "rejected") console.warn(`github-data: no open-source count (${os.reason?.message ?? os.reason})`);

await mkdir(new URL(".", OUT), { recursive: true });
await writeFile(OUT, JSON.stringify(data));
console.log(
  `github-data: graph ${data.calendar ? `${data.calendar.total} contributions` : "skipped"}, ` +
    `open source ${data.openSource ? `${data.openSource.total} in ${data.openSource.year}` : "skipped"}`,
);
