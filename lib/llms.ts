import { absoluteUrl, profile } from "@/content/profile";
import { education } from "@/content/education";
import { timeline } from "@/content/experience";
import { projects, projectsWithPages } from "@/content/projects";
import { awards, writing } from "@/content/writing";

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
