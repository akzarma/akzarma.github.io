import { about, introText } from "@/content/about";
import { absoluteUrl, profile } from "@/content/profile";
import { education } from "@/content/education";
import { timeline } from "@/content/experience";
import { projects, projectsWithPages } from "@/content/projects";
import { categories, skills } from "@/content/stack";
import { awards, writing } from "@/content/writing";
import { githubData } from "@/lib/github";

/** A plain-text summary for language models (llmstxt.org), built from the same data as the site. */
export function llmsText() {
  const roles = timeline.filter((t) => t.kind === "role");
  return `# ${profile.name}

> ${profile.role}. Founding engineer at ngram. Writing code since ${profile.codingSince}.

${profile.name} (${profile.handle}) builds products end to end. ${profile.lines.work.toLocaleString("en-GB")} lines of code at work and ${profile.lines.personal.toLocaleString("en-GB")} on personal projects since ${profile.lines.since} (counted ${profile.lines.asOf}).

## Experience

${roles.map((r) => `- ${r.title}, ${r.org} (${r.when}${r.place ? `, ${r.place.name}` : ""}): ${r.summary}`).join("\n")}

## Education

${education.map((e) => `- ${e.school}: ${e.course} (${e.when}). ${e.note}`).join("\n")}

## Projects

${projects.map((p) => `- [${p.name}](${p.page ? absoluteUrl(`/projects/${p.slug}/`) : (p.links[0]?.href ?? absoluteUrl("/#work"))}): ${p.summary}`).join("\n")}

## Recognition

${awards.map((a) => `- ${a.result}, ${a.event} (${a.date}, ${a.place})`).join("\n")}

## Writing

${writing.map((w) => `- [${w.title}](${w.external ? w.href : absoluteUrl(w.href)}) (${w.date}, ${w.where}): ${w.summary}`).join("\n")}

## Contact

- Email: ${profile.email}
- Book a 30-minute call: ${profile.booking}
${profile.socials.map((s) => `- ${s.label}: ${s.href}`).join("\n")}

## Pages

- [Home](${absoluteUrl("/")})
${projectsWithPages.map((p) => `- [${p.name}](${absoluteUrl(`/projects/${p.slug}/`)})`).join("\n")}
- [Colophon and licences](${absoluteUrl("/colophon/")})
`;
}

const nf = new Intl.NumberFormat("en-GB");
const link = (href: string) => (href.startsWith("/") ? absoluteUrl(href) : href);

/**
 * The long version of llms.txt: everything the site says, as plain text. It is
 * also what the site's "Ask me anything" assistant answers from.
 */
export function llmsFullText() {
  const github = githubData();
  const os = github.openSource;
  const updated = github.fetchedAt ? new Date(github.fetchedAt).toISOString().slice(0, 10) : null;

  const experience = timeline.map((t) => {
    const head = t.kind === "role" ? `### ${t.title}, ${t.org} (${t.when}${t.place ? `, ${t.place.name}` : ""})` : `### ${t.when}: ${t.title}`;
    const points = t.points?.map((p) => `- ${p}`).join("\n");
    const links = t.links?.length ? `Links: ${t.links.map((l) => `${l.label} (${link(l.href)})`).join(", ")}` : "";
    return [head, t.summary, points, links].filter(Boolean).join("\n");
  });

  const github_ = [
    os &&
      `- ${nf.format(os.total)} open-source contributions in ${os.year} so far (commits, pull requests, issues and reviews in public repositories), including ${nf.format(os.prsToOthers)} pull requests to ${nf.format(os.otherProjects)} projects run by other people.`,
    github.calendar && `- ${nf.format(github.calendar.total)} contributions on GitHub in the last year, public and private.`,
    updated && `- Counted on ${updated}.`,
    `- Profile: https://github.com/${profile.handle}`,
  ].filter(Boolean);

  const projectText = projects.map((p) => {
    const lines = [`### ${p.name}: ${p.tagline}`, p.summary];
    const facts = [p.context, p.status && `Status: ${p.status}`, `Stack: ${p.stack.join(", ")}`].filter(Boolean);
    lines.push(facts.join(". ") + ".");
    if (p.page) {
      lines.push(...p.page.overview);
      if (p.page.features.length) lines.push(`Features:\n${p.page.features.map((f) => `- ${f}`).join("\n")}`);
      if (p.page.hard.length) lines.push(`Hard parts:\n${p.page.hard.map((h) => `- ${h.title}: ${h.body}`).join("\n")}`);
      if (p.page.note) lines.push(p.page.note);
    }
    lines.push(`Links: ${[p.page && `Project page (${absoluteUrl(`/projects/${p.slug}/`)})`, ...p.links.map((l) => `${l.label} (${link(l.href)})`)].filter(Boolean).join(", ")}`);
    return lines.join("\n");
  });

  const stack = categories.map((c) => {
    const items = skills.filter((s) => s.category === c);
    return `### ${c}\n${items.map((s) => `- ${s.name}${s.note ? ` (${s.note})` : ""}${s.used.length ? `: used in ${s.used.map((u) => u.label).join(", ")}` : ""}`).join("\n")}`;
  });

  return `# ${profile.name}: the full profile

> ${profile.role}. Founding engineer at ngram. Writing code since ${profile.codingSince}. The short version is ${absoluteUrl("/llms.txt")}.

## About

${introText()}

${about.lookInside}

${about.lede} ${about.story}

Agents in parallel: ${about.agents}

Off the clock: ${about.offTheClock}

Favourite line: “${profile.quote}”

Lines of code: ${nf.format(profile.lines.work)} at work and ${nf.format(profile.lines.personal)} on personal projects since ${profile.lines.since} (counted ${profile.lines.asOf}).

## Experience, newest first

${experience.join("\n\n")}

## Open source and GitHub

${github_.join("\n")}

## Education

${education.map((e) => `- ${e.school}: ${e.course} (${e.when}). ${e.note}`).join("\n")}

## Projects

${projectText.join("\n\n")}

## Stack

${stack.join("\n\n")}

## Recognition

${awards.map((a) => `- ${a.result}, ${a.event} (${a.date}, ${a.place}). ${a.detail}`).join("\n")}

## Writing

${writing.map((w) => `- ${w.title} (${w.date}, ${w.where}): ${w.summary} ${w.external ? w.href : absoluteUrl(w.href)}`).join("\n")}

## Contact

- Email: ${profile.email}
- Book a 30-minute call: ${profile.booking}
${profile.socials.map((s) => `- ${s.label}: ${s.href}`).join("\n")}
`;
}
