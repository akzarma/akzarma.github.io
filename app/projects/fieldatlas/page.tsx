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
    src: "/images/shots/fieldatlas/product-research-search",
    alt: "The research library search for “dairy”: 19 results with filters for resource type and theme, each result showing its type, year, authors and an excerpt.",
    caption: "Research library search, with filters for type, theme, country, year and language.",
  },
  {
    src: "/images/shots/fieldatlas/product-research-hub",
    alt: "The Kenya country hub: a photo header describing the work in Kenya, and counts of publications, solutions, projects and experts.",
    caption: "Country and theme hubs fill themselves from the records tagged with them.",
  },
  {
    src: "/images/shots/fieldatlas/product-research-publication",
    alt: "A policy brief page: title, authors, a one-line finding, and buttons to open the source record, copy the citation, or download RIS and BibTeX.",
    caption: "Every publication gets a citable page, with RIS and BibTeX.",
  },
  {
    src: "/images/shots/fieldatlas/product-research-solution",
    alt: "A solution page for satellite-indexed livestock insurance, with its piloting status, results and a programme contact.",
    caption: "Field-tested solutions link back to the research behind them.",
  },
  {
    src: "/images/shots/fieldatlas/product-field-job",
    alt: "A delivered maintenance job in FieldAtlas Field: the completed checklist with photos and a string voltage reading, the customer contact, and the site’s inverter, module and switchgear serial numbers.",
    caption: "A delivered Field job: checklist, photos, readings and equipment serials together.",
  },
];

const hardParts = [
  { title: "Publishing control", body: "Pending revisions never replace a live page until they are approved, and only approved revisions can be scheduled." },
  { title: "Versioned approvals", body: "Editing a job after approval creates a new version. The approved version is kept exactly as it was." },
  { title: "Audit trail", body: "Publishing, approvals and rollbacks are recorded with who acted and when." },
  { title: "Linked translations", body: "English and French versions are linked, and a translation is flagged as out of date when its source changes." },
  { title: "Permission checks", body: "Access is checked on every page, search result and export, so private evidence stays private." },
  { title: "Data export", body: "CSV exports at any time, and at exit a ZIP with every record, file and the full audit history." },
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
      <header className="has-orbs relative isolate -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]">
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
            <BrowserFrame url="FieldAtlas Field, signed in as a supervisor">
              <Picture
                src="/images/shots/fieldatlas/product-field-dashboard"
                alt="The FieldAtlas Field dashboard of a demo solar contractor: counts of upcoming, overdue, awaiting-review, changes-requested, ready-to-deliver and delivered jobs, with lists of jobs awaiting review and overdue jobs."
                sizes="(min-width: 1320px) 1240px, 100vw"
                priority
                className="block h-auto w-full"
              />
            </BrowserFrame>
            <div className="absolute -bottom-10 right-4 hidden w-[19%] max-w-[230px] md:block lg:right-10">
              <Iphone>
                <Picture
                  src="/images/shots/fieldatlas/app-research-mobile"
                  alt="The public site of a demo research institute on a phone, built with FieldAtlas Research."
                  sizes="230px"
                  className="block size-full object-cover object-top"
                />
              </Iphone>
            </div>
          </div>
          <p className="mt-16 text-[13px] text-ink-3 md:mt-20">
            Screens come from FieldAtlas’s live product site and demo workspaces, which run on fixture data: the organisations, people and jobs are fictional.
          </p>
        </div>
      </header>

      <Section id="problem" eyebrow="Why it exists" title="Evidence ends up spread across chats, drives and spreadsheets.">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="prose-body lg:col-span-7" data-reveal="fade">
            <p>
              Field work produces evidence: photos of an installed inverter, readings from a string test, notes from a district
              visit, a dataset from several seasons of trials. That evidence usually ends up spread across messaging groups,
              shared drives and spreadsheets.
            </p>
            <p>
              Solar contractors assemble handover documents from WhatsApp threads. Research institutes publish French versions
              that have quietly fallen out of date. Programme teams rebuild their indicator reports every quarter.
            </p>
            <p>
              FieldAtlas keeps evidence attached to its context from the moment it is captured, makes sure a second person
              reviews it, and delivers it to the right audience in a form they can rely on.
            </p>
          </div>
          <div className="lg:col-span-5" data-reveal="rise">
            <ul className="panel space-y-5 p-6 sm:p-8">
              {[
                ["People approve, not software", "No AI-generated public answers and no automated publishing. Every page and handover pack is approved by a person, and the audit trail records who."],
                ["Your data stays portable", "Built on Drupal 11 and open standards, with exports at any time."],
                ["Designed for difficult conditions", "Weak networks, two languages, small screens and busy reviewers."],
                ["Each organisation is isolated", "Every organisation has its own deployment, never sharing storage with another."],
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
        title="One platform, two editions."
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
                      src="/images/shots/fieldatlas/product-research-dashboard"
                      alt="The editor’s dashboard in FieldAtlas Research: counts of items in review, changes requested, approved, drafts, translations to update and published, and a list of records assigned to the editor in English and French."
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
                      src="/images/shots/fieldatlas/product-field-jobs"
                      alt="The jobs list in FieldAtlas Field: each job with its customer and site, assigned technician, scheduled time and state, with buttons for a new job and CSV export."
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

      <Section id="flow" eyebrow="How it works" title="Capture, review and deliver.">
        <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
          {[
            ["Capture", "Checklists with required photos and readings, field notes, documents and datasets. Field uploads retry on weak networks without creating duplicates."],
            ["Review", "Contributors cannot publish their own work and technicians cannot approve their own jobs. Reviewers approve or request changes."],
            ["Deliver", "A citable public page, or a handover pack sent by email or by an expiring link you can revoke. Every delivery is recorded."],
          ].map(([h, b], i) => (
            <li key={h} className="card lift p-6 sm:p-8" data-reveal="rise" style={{ ["--i" as string]: i }}>
              <p className="mono text-[13px] text-ink-3">0{i + 1}</p>
              <h3 className="display-sm mt-6">{h}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{b}</p>
            </li>
          ))}
        </ol>
        <div className="panel mt-10 px-5 pb-8 pt-10 sm:px-10" data-reveal="fade">
          <div className="mx-auto grid max-w-[880px] grid-cols-3 gap-3 sm:gap-8">
            {[
              ["/images/shots/fieldatlas/product-field-phone-jobs", "A technician’s job list on a phone, with a job sent back by the supervisor and one scheduled for today.", "My jobs"],
              ["/images/shots/fieldatlas/product-field-phone-checklist", "A job checklist on a phone, showing the supervisor’s requested changes, the site address and a checklist item with instructions.", "Checklist"],
              ["/images/shots/fieldatlas/product-field-phone-hindi", "The technician’s job list on a phone with the interface in Hindi.", "In Hindi"],
            ].map(([src, alt, label], i) => (
              <figure key={src} className={i === 1 ? "sm:-translate-y-6" : undefined}>
                <Iphone>
                  <Picture src={src} alt={alt} sizes="(min-width: 640px) 260px, 30vw" className="block size-full object-cover object-top" />
                </Iphone>
                <figcaption className="mt-3 text-center text-[13px] text-ink-3">{label}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-[34rem] text-center text-[14px] text-ink-2">
            The technician app: required photos and readings, the supervisor’s requested changes on the job, and an optional
            Hindi interface.
          </p>
        </div>
      </Section>

      <Section
        id="details"
        eyebrow="Features"
        title="Built for review and accountability."
        lede="Designed for the days when the network drops, the reviewer is away and an auditor asks who changed what."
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
          <BrowserFrame url="FieldAtlas Research, programme workspace">
            <LensShot
              src="/images/shots/fieldatlas/product-research-programme"
              alt="A programme in FieldAtlas Research: its milestones and deliverables with owners, due dates and status, and an evidence register whose files are private by default."
              sizes="(min-width: 1320px) 1240px, 100vw"
            />
          </BrowserFrame>
          <p className="mt-4 text-center text-[13px] text-ink-3">
            Programme operations: milestones, deliverables and a private evidence register. Hover to magnify.
          </p>
        </div>
      </Section>

      <Section
        id="architecture"
        eyebrow="Architecture"
        title="A separate deployment for every organisation."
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
                <th scope="col" className="py-3 pr-6 font-medium text-left"><span className="eyebrow">Layer</span></th>
                <th scope="col" className="py-3 pr-6 font-medium text-left"><span className="eyebrow">Choice</span></th>
                <th scope="col" className="py-3 font-medium text-left"><span className="eyebrow">Version</span></th>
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
                  <Picture src="/images/shots/fieldatlas/site-home-mobile" alt="The FieldAtlas product site on a phone: “Evidence management for research and field teams”." sizes="230px" className="block size-full object-cover object-top" />
                </Iphone>
              </div>
            </div>
            <figcaption className="mt-6 text-center text-[13.5px] text-ink-3">On a phone: research search, and the product site.</figcaption>
          </figure>
          <figure className="panel flex flex-col gap-6 p-6 sm:p-8" data-reveal="rise" style={{ ["--i" as string]: 1 }}>
            <BrowserFrame url="fieldatlas-app.vercel.app">
              <Picture
                src="/images/shots/fieldatlas/site-editions"
                alt="The product site’s editions section: FieldAtlas Research for research institutes, foundations, NGOs and university centres, and FieldAtlas Field for solar and electrical contractors in India, each with a product screenshot."
                sizes="(min-width: 768px) 600px, 100vw"
                className="block h-auto w-full"
              />
            </BrowserFrame>
            <figcaption className="text-[13.5px] text-ink-3">How the product site introduces the two editions.</figcaption>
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
        title="A static site with one live island."
        lede="The product site is plain HTML, CSS and small scripts on Vercel, with real product screenshots. React only mounts where it earns its place: a border-beam island from libraries.dev, the same family this portfolio uses."
      >
        <div data-reveal="fade">
          <BrowserFrame url="fieldatlas-app.vercel.app">
            <Picture
              src="/images/shots/fieldatlas/site-home"
              alt="The FieldAtlas product site: “Evidence management for research and field teams”, with buttons to book a walkthrough or take the product tour, above a screenshot of the Field dashboard."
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
