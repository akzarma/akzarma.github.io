import type { Metadata } from "next";
import Link from "next/link";

import { LazyIsolationScene } from "@/components/case/lazy-isolation";
import { LensShot } from "@/components/case/lens-shot";
import { ScreenCycler, type Screen } from "@/components/case/screen-cycler";
import { BrowserFrame } from "@/components/fx/browser-frame";
import { EditionSwitcher } from "@/components/fx/edition-switcher";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/site/icons";
import { JsonLd } from "@/components/site/json-ld";
import { Picture } from "@/components/site/picture";
import { Iphone } from "@/components/ui/iphone";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { absoluteUrl, profile } from "@/content/profile";

const title = "FieldAtlas case study";
const description =
  "How I built FieldAtlas: one Drupal 11 codebase with two editions, bilingual research publishing and field jobs that end in a signed handover pack, each organisation on its own isolated deployment.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects/fieldatlas/" },
  openGraph: {
    type: "article",
    url: "/projects/fieldatlas/",
    title: `${title} · ${profile.name}`,
    description,
    images: [{ url: "/og/fieldatlas.png", width: 1200, height: 630, alt: "FieldAtlas case study, beside a screenshot of a live FieldAtlas Research workspace." }],
  },
  twitter: { title: `${title} · ${profile.name}`, description, images: ["/og/fieldatlas.png"] },
};

const meta = [
  { k: "Role", v: "Product, design and engineering" },
  { k: "Shipped", v: "December 2026, version 1.0" },
  { k: "Platform", v: "Drupal 11 on PHP 8.4" },
  { k: "Runs on", v: "Docker: PostgreSQL, Redis, Solr, nginx" },
];

const screens: Screen[] = [
  {
    src: "/images/shots/fieldatlas/app-research-search",
    alt: "FieldAtlas search results for “milk”: 132 results with filters for type, resource type, theme, country, year and language.",
    caption: "Search with facets for type, theme, country, year and language.",
  },
  {
    src: "/images/shots/fieldatlas/app-research-fr",
    alt: "The same research site in French, with a French headline and navigation.",
    caption: "The whole public site in French, with linked translations.",
  },
  {
    src: "/images/shots/fieldatlas/app-research-hub",
    alt: "The India country hub: a photo header with a description of the work there, and counts of publications, solutions, projects and experts.",
    caption: "Country and theme hubs fill themselves from tags.",
  },
  {
    src: "/images/shots/fieldatlas/app-research-publication",
    alt: "A policy brief page: title, authors, a one-line summary and buttons to open the source record, copy the citation, or download RIS and BibTeX.",
    caption: "Every publication gets a citable page, with RIS and BibTeX exports.",
  },
];

const hardParts = [
  {
    title: "Nothing goes live by accident",
    body: "A pending revision sits beside the live page, not on top of it. Scheduled publishing only accepts approved revisions, so a draft can never slip out on a timer.",
  },
  {
    title: "Uploads that survive a bad signal",
    body: "Photos queue on the phone and retry on their own, without creating duplicates.",
  },
  {
    title: "Every decision on the record",
    body: "Publishing, approvals, change requests and rollbacks land in an audit trail, with the role that acted and when.",
  },
  {
    title: "Translations that know they are stale",
    body: "English and French versions are linked. When the source changes, the translation is flagged and joins the translation queue.",
  },
  {
    title: "Search that knows who is asking",
    body: "Permission checks run on every page, search result and export, so private field evidence never appears in a public result.",
  },
  {
    title: "Leave with everything",
    body: "CSV exports at any time, and a full ZIP at exit: records, original files and the complete audit history.",
  },
];

const stack = [
  ["Application", "Drupal 11 (minimal profile)", "11.4"],
  ["Runtime", "PHP-FPM", "8.4"],
  ["Database", "PostgreSQL with pg_trgm", "16"],
  ["Cache", "Redis, no persistence, LRU", "7"],
  ["Search", "Solr through Search API (research); database search (field)", "9.8"],
  ["Web server", "nginx", "1.27"],
  ["Background work", "A worker container running Drupal queues and cron", ""],
  ["Documents", "dompdf for handover packs, league/csv for imports", ""],
  ["Sign-in", "Two-step verification (TFA) for privileged roles", ""],
  ["Themes", "Twig, Single Directory Components, CSS custom properties", ""],
];

const quality = [
  "Acceptance checks for both editions, plus a script that provisions, upgrades and rolls back a workspace end to end.",
  "Playwright and axe end-to-end tests covering responsiveness and WCAG scans, running in CI.",
  "WCAG 2.2 AA as the accessibility target for every workspace.",
  "Encrypted backups per workspace, each with its own key, and restores that are drilled, not assumed.",
  "Release history with a tested rollback for every release.",
  "An operator runbook, setup and upgrade guides, and a traceability document linking each requirement to how it is verified.",
];

const isolation = ["Its own Docker Compose project and private network", "Its own PostgreSQL database and volumes", "Its own files, search index and cache", "Its own secrets and backup key", "Its own accounts, admin included"];

function articleJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    author: { "@id": absoluteUrl("/#person") },
    datePublished: "2026-12",
    image: absoluteUrl("/og/fieldatlas.png"),
    mainEntityOfPage: absoluteUrl("/projects/fieldatlas/"),
    about: { "@type": "SoftwareApplication", name: "FieldAtlas", applicationCategory: "BusinessApplication", url: "https://fieldatlas-app.vercel.app" },
  };
}

function Section({ id, eyebrow, title, children, lede }: { id: string; eyebrow: string; title: string; lede?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section">
      <div className="page">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow" data-reveal="fade">{eyebrow}</p>
            <h2 id={`${id}-title`} className="display-md mt-5" data-reveal="rise">
              {title}
            </h2>
          </div>
          {lede && (
            <p className="lede md:col-span-5" data-reveal="fade">
              {lede}
            </p>
          )}
        </div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export default function FieldAtlasCaseStudy() {
  return (
    <article>
      <ScrollProgress />
      <JsonLd data={articleJsonLd()} />

      {/* Hero */}
      <header className="relative isolate -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]">
        <div className="orbs" aria-hidden>
          <span className="orb" style={{ width: 560, height: 560, right: "-10%", top: "-20%", background: "var(--orb-4)", ["--orb-dx" as string]: "-50px" }} />
          <span className="orb" style={{ width: 420, height: 420, left: "-8%", top: "10%", background: "var(--orb-3)", ["--orb-duration" as string]: "30s" }} />
        </div>
        <div className="page pb-16 pt-10 md:pb-24 md:pt-16">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Work", path: "/#work" },
              { name: "FieldAtlas", path: "/projects/fieldatlas/" },
            ]}
          />
          <p className="eyebrow hero-fade mt-10" style={{ ["--d" as string]: "0ms" }}>
            Case study
          </p>
          <h1 className="display-xl mt-6">
            <span className="hero-line" style={{ ["--l" as string]: 0 }}>
              <span>FieldAtlas</span>
            </span>
          </h1>
          <p className="lede hero-fade mt-8 max-w-[40rem]" style={{ ["--d" as string]: "300ms" }}>
            Field work, turned into proof people can trust. Teams capture evidence where the work happens, someone else checks
            it, and the right people receive it: as a published page they can search and cite, or as a signed handover pack
            they can file.
          </p>
          <div className="hero-fade mt-10 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ ["--d" as string]: "420ms" }}>
            <a href="https://fieldatlas-app.vercel.app" target="_blank" rel="noopener" className="btn btn-primary">
              Visit the product site
              <ArrowUpRight size={16} />
            </a>
            <a href="https://fieldatlas-app.vercel.app/live" target="_blank" rel="noopener" className="link-arrow">
              Try a live workspace
              <ArrowUpRight size={15} />
            </a>
          </div>

          <dl className="hero-fade mt-14 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4" style={{ ["--d" as string]: "540ms" }}>
            {meta.map((m) => (
              <div key={m.k}>
                <dt className="eyebrow">{m.k}</dt>
                <dd className="mt-2.5 text-[15px] text-ink">{m.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="page pb-10">
          <div className="relative" data-reveal="fade">
            <BrowserFrame url="FieldAtlas Research, live demo workspace">
              <Picture
                src="/images/shots/fieldatlas/app-research-home"
                alt="The public home page of a live FieldAtlas Research demo workspace for a fictional research institute: a large headline about safer food, a search box and audience shortcuts beside a photo of a poultry farm."
                sizes="(min-width: 1320px) 1240px, 100vw"
                priority
                className="block h-auto w-full"
              />
            </BrowserFrame>
            <div className="absolute -bottom-10 right-4 hidden w-[19%] max-w-[230px] md:block lg:right-10">
              <Iphone>
                <Picture
                  src="/images/shots/fieldatlas/app-research-mobile"
                  alt="The same research site on a phone."
                  sizes="230px"
                  className="block size-full object-cover object-top"
                />
              </Iphone>
            </div>
          </div>
          <p className="mt-16 text-[13px] text-ink-3 md:mt-20">
            The demo workspace runs fixture content: the research institute and its publications are fictional.
          </p>
        </div>
      </header>

      <Section id="problem" eyebrow="The problem" title="Good evidence kept getting lost on the way.">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="prose-body lg:col-span-7" data-reveal="fade">
            <p>
              Field work produces proof: photos of an installed inverter, readings from a string test, interview notes from a
              district visit, a dataset from three seasons of trials. Someone, somewhere, needs to trust all of it, and too
              often it travels badly.
            </p>
            <p>
              A solar contractor assembles a handover document from a WhatsApp group late at night. A research institute
              publishes a brief whose French version quietly fell out of date. A programme team rebuilds its indicator report
              from scratch every quarter.
            </p>
            <p>
              FieldAtlas keeps evidence attached to its context from the moment it is captured, makes sure a second person
              checks it, and delivers it to the right audience in a form they can rely on.
            </p>
          </div>
          <div className="lg:col-span-5" data-reveal="rise">
            <ul className="panel space-y-5 p-6 sm:p-8">
              {[
                ["People approve. Machines do not.", "No public AI answers and no AI publishing. Every page and handover pack is approved by a person, and the record says who."],
                ["Proof should outlive the tools.", "Built on Drupal 11 and open standards, with full exports at any time."],
                ["Design for the hard places.", "Weak networks, two languages, small screens, busy supervisors."],
                ["Separate by default.", "One isolated deployment per organisation."],
              ].map(([h, b]) => (
                <li key={h}>
                  <p className="title">{h}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{b}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 px-2 text-[13px] text-ink-3">The four principles the product is built around.</p>
          </div>
        </div>
      </Section>

      <Section
        id="editions"
        eyebrow="One codebase, two editions"
        title="Different fields. The same promise about evidence."
        lede="The edition is chosen when a workspace is provisioned. Research adds French and a Solr search index; Field adds Hindi screens for technicians and uses database search."
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="fade">
            <div className="rounded-[22px] border border-line bg-elevated p-2 shadow-[var(--frame-shadow)]">
              <EditionSwitcher
                first={{
                  id: "research",
                  label: "Research",
                  content: (
                    <Picture
                      src="/images/shots/fieldatlas/research-top"
                      alt="FieldAtlas Research page: “A public knowledge site your editors can actually govern.” with a preview of a bilingual policy brief and its citation."
                      sizes="(min-width: 1024px) 860px, 100vw"
                      className="block h-auto w-full"
                    />
                  ),
                }}
                second={{
                  id: "field",
                  label: "Field",
                  content: (
                    <Picture
                      src="/images/shots/fieldatlas/field-top"
                      alt="FieldAtlas Field page: “Stop assembling WhatsApp threads into handover documents.” beside a phone showing a rooftop solar checklist."
                      sizes="(min-width: 1024px) 860px, 100vw"
                      className="block h-auto w-full"
                    />
                  ),
                }}
              />
            </div>
          </div>
          <div className="space-y-5 lg:col-span-4">
            <div className="card p-6" data-reveal="rise">
              <p className="eyebrow">Research and Programmes</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
                For research institutes, foundations, NGOs and university centres. A research record goes through editorial
                review to a bilingual public page, then to search and citation. Programme operations sit behind it:
                milestones, private evidence and indicators.
              </p>
            </div>
            <div className="card p-6" data-reveal="rise" style={{ ["--i" as string]: 1 }}>
              <p className="eyebrow">Field</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
                For field-service teams in India, starting with solar and electrical contractors. A job goes to a mobile
                checklist with photos, then to supervisor approval, and ends as a branded handover pack sent by email or by an
                expiring link.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="flow" eyebrow="How proof moves" title="Capture. Review. Deliver. In that order, every time.">
        <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
          {[
            ["Capture", "Checklists with required photos and readings, field notes, documents and data. Field uploads retry on weak networks and never arrive twice."],
            ["Review", "Contributors cannot publish their own work and technicians cannot approve their own jobs. Reviewers approve, or send it back with a note."],
            ["Deliver", "A public page with a proper citation, or a handover pack sent by email or by an expiring link you can revoke. Every delivery is recorded."],
          ].map(([h, b], i) => (
            <li key={h} className="card lift p-6 sm:p-8" data-reveal="rise" style={{ ["--i" as string]: i }}>
              <p className="mono text-[13px] text-ink-3">0{i + 1}</p>
              <h3 className="display-sm mt-6">{h}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{b}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10" data-reveal="fade">
          <BrowserFrame url="fieldatlas-app.vercel.app/field">
            <LensShot
              src="/images/shots/fieldatlas/field-job"
              alt="The Field page’s walkthrough of one job, from scheduling and the technician’s checklist to supervisor approval and the handover pack."
              sizes="(min-width: 1320px) 1240px, 100vw"
            />
          </BrowserFrame>
          <p className="mt-4 text-center text-[13px] text-ink-3">One job followed all the way through, from the product site. Hover to magnify.</p>
        </div>
      </Section>

      <Section
        id="details"
        eyebrow="Built for the hard parts"
        title="The unglamorous details, done properly."
        lede="Most tools look fine on a good day in the office. These are the days FieldAtlas is designed around."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {hardParts.map((h, i) => (
            <div key={h.title} className="card lift p-6 sm:p-7" data-reveal="rise" style={{ ["--i" as string]: i % 3 }}>
              <h3 className="title">{h.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{h.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10" data-reveal="fade">
          <BrowserFrame url="fieldatlas-app.vercel.app">
            <LensShot
              src="/images/shots/fieldatlas/home-details"
              alt="The product site’s illustrations of publishing control, the upload queue, the audit trail, stale translations, permission-aware search and the full export."
              sizes="(min-width: 1320px) 1240px, 100vw"
            />
          </BrowserFrame>
        </div>
      </Section>

      <Section
        id="architecture"
        eyebrow="Architecture"
        title="Your own workspace. Not a slice of someone else’s."
        lede="Each organisation runs as its own Docker Compose project on a private network. A problem in one workspace cannot spill into another, and an acceptance check proves it."
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="panel lg:col-span-7" data-reveal="fade">
            <LazyIsolationScene />
          </div>
          <div className="lg:col-span-5" data-reveal="rise">
            <h3 className="title">Every workspace gets</h3>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {isolation.map((item) => (
                <li key={item} className="py-3.5 text-[15.5px] text-ink-2">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[14px] leading-relaxed text-ink-3">
              Private files are only ever served through Drupal’s access checks, never directly by nginx.
            </p>
          </div>
        </div>

        <div className="mt-16 overflow-x-auto" data-reveal="fade">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <caption className="sr-only">The FieldAtlas 1.0 stack</caption>
            <thead>
              <tr className="border-b border-line-strong">
                <th scope="col" className="eyebrow py-3 pr-6 font-medium">Layer</th>
                <th scope="col" className="eyebrow py-3 pr-6 font-medium">Choice</th>
                <th scope="col" className="eyebrow py-3 font-medium">Version</th>
              </tr>
            </thead>
            <tbody>
              {stack.map(([layer, choice, version]) => (
                <tr key={layer} className="border-b border-line">
                  <th scope="row" className="py-3.5 pr-6 font-normal text-ink">{layer}</th>
                  <td className="py-3.5 pr-6 text-ink-2">{choice}</td>
                  <td className="mono py-3.5 text-ink-3">{version}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="screens" eyebrow="The product, live" title="Screens from a running workspace.">
        <div data-reveal="fade">
          <ScreenCycler screens={screens} />
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <figure className="panel flex flex-col items-center gap-6 p-8" data-reveal="rise">
            <div className="flex w-full justify-center gap-5">
              <div className="w-[44%] max-w-[230px]">
                <Iphone>
                  <Picture src="/images/shots/fieldatlas/app-research-search-mobile" alt="Search results on a phone." sizes="230px" className="block size-full object-cover object-top" />
                </Iphone>
              </div>
              <div className="w-[44%] max-w-[230px] translate-y-6">
                <Iphone>
                  <Picture src="/images/shots/fieldatlas/field-mobile" alt="The Field page of the product site on a phone." sizes="230px" className="block size-full object-cover object-top" />
                </Iphone>
              </div>
            </div>
            <figcaption className="mt-6 text-center text-[13.5px] text-ink-3">Small screens are a first-class target, not an afterthought.</figcaption>
          </figure>
          <figure className="panel flex flex-col gap-6 p-6 sm:p-8" data-reveal="rise" style={{ ["--i" as string]: 1 }}>
            <BrowserFrame url="fieldatlas-app.vercel.app/research">
              <Picture
                src="/images/shots/fieldatlas/research-states"
                alt="The editorial workflow: draft, in review, changes requested or approved, published and archived, with rules such as contributors cannot publish their own work."
                sizes="(min-width: 768px) 600px, 100vw"
                className="block h-auto w-full"
              />
            </BrowserFrame>
            <figcaption className="text-[13.5px] text-ink-3">Clear states and rules for every revision, so there are no surprises on the live site.</figcaption>
          </figure>
        </div>
      </Section>

      <Section
        id="quality"
        eyebrow="Quality and operations"
        title="Operated, not just deployed."
        lede="Each organisation’s workspace is run, backed up, updated and supported, so the operational tooling shipped with the product."
      >
        <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
          {quality.map((q, i) => (
            <li key={q} className="card flex gap-4 p-6" data-reveal="rise" style={{ ["--i" as string]: i % 2 }}>
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
              <p className="text-[15.5px] leading-relaxed text-ink-2">{q}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="site"
        eyebrow="The product site"
        title="A static site with a few live islands."
        lede="The marketing site is plain HTML, CSS and small scripts on Vercel. React only mounts where it earns its place: the dotted thinking orbs and the border beam, the same libraries.dev family this portfolio uses."
      >
        <div data-reveal="fade">
          <BrowserFrame url="fieldatlas-app.vercel.app">
            <Picture
              src="/images/shots/fieldatlas/home-hero"
              alt="The FieldAtlas product site hero: “Field work, turned into proof people can trust.” beside soft gradient orbs and status cards for an approved job, a bilingual policy brief and a handover pack."
              sizes="(min-width: 1320px) 1240px, 100vw"
              className="block h-auto w-full"
            />
          </BrowserFrame>
        </div>
      </Section>

      <nav aria-label="More work" className="page pb-24 pt-6">
        <div className="flex flex-col justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
          <Link href="/#work" className="link-arrow">
            <ArrowLeft size={15} />
            All work
          </Link>
          <Link href="/projects/stockgpt/" className="group text-right">
            <span className="eyebrow">Next project</span>
            <span className="title mt-2 flex items-center justify-end gap-2">
              StockGPT
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
