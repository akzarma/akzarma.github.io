import Link from "next/link";
import type { ReactNode } from "react";

import { LivePreview } from "@/components/home/live-preview";
import { ArrowRight, ArrowUpRight } from "@/components/site/icons";
import { MagicCard } from "@/components/ui/magic-card";
import { projectBySlug, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

function get(slug: string) {
  const p = projectBySlug(slug);
  if (!p) throw new Error(`Unknown project ${slug}`);
  return p;
}

function Meta({ project }: { project: Project }) {
  if (!project.status && !project.context) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.status && (
        <span className="chip">
          <span className="status-dot !size-1.5" />
          {project.status}
        </span>
      )}
      {project.context && <span className="chip">{project.context}</span>}
    </div>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.page && (
        <Link href={`/projects/${project.slug}/`} className="link-arrow">
          How it works
          <ArrowRight size={15} />
          <span className="sr-only">: {project.name}</span>
        </Link>
      )}
      {project.links.map((l) => (
        <a key={l.href} href={l.href} className="link-arrow" target="_blank" rel="noopener">
          {l.label}
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
      {items.map((s) => (
        <li key={s} className="mono rounded-md bg-surface-2 px-2 py-1 text-[11.5px] text-ink-2">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Tile({ children, className, i = 0 }: { children: ReactNode; className?: string; i?: number }) {
  return (
    <div className={cn("lift rounded-[24px]", className)} data-reveal="rise" style={{ ["--i" as string]: i }}>
      <MagicCard
        className="h-full rounded-[24px]"
        gradientSize={320}
        gradientColor="var(--surface-2)"
        gradientOpacity={0.9}
        gradientFrom="var(--orb-1)"
        gradientTo="var(--orb-2)"
      >
        {children}
      </MagicCard>
    </div>
  );
}

function Heading({ project }: { project: Project }) {
  return (
    <div>
      <h3 className="display-sm">{project.name}</h3>
      <p className="mt-2 text-[15px] text-ink-3">{project.tagline}</p>
    </div>
  );
}

/** Threadboard, full width: a desktop preview beside the text. */
function Feature({ slug, i }: { slug: string; i: number }) {
  const p = get(slug);
  return (
    <Tile className="md:col-span-12" i={i}>
      <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
        <div className="lg:col-span-7">
          {p.shots?.desktop && <LivePreview shot={p.shots.desktop} live={p.frameable} name={p.name} sizes="(min-width: 1024px) 720px, 100vw" />}
        </div>
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Meta project={p} />
          <Heading project={p} />
          <p className="text-[16px] leading-relaxed text-ink-2">{p.summary}</p>
          <Stack items={p.stack} />
          <Links project={p} />
        </div>
      </div>
    </Tile>
  );
}

type Media = "desktop" | "phone" | ReactNode;

/**
 * Every other project: a media well on top, then the text. The well has the
 * same proportions on every tile, so tiles side by side line up whether they
 * hold a site in a browser, a phone, or a sketch of what the project does.
 */
function ProjectTile({ slug, i, media, className, wellClassName }: { slug: string; i: number; media: Media; className?: string; wellClassName?: string }) {
  const p = get(slug);
  const well = "relative aspect-[16/10] overflow-hidden rounded-[18px] bg-surface";
  let content: ReactNode;
  if (media === "desktop" && p.shots?.desktop) {
    content = (
      <div className={cn(well, "px-5 pt-5 sm:px-7 sm:pt-7", wellClassName)}>
        <LivePreview
          shot={p.shots.desktop}
          live={p.frameable}
          name={p.name}
          sizes="(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw"
          className="static"
          toggleClassName="absolute bottom-3 right-3"
        />
      </div>
    );
  } else if (media === "phone" && p.shots?.mobile) {
    content = (
      <div className={cn(well, "pt-6 sm:pt-8", wellClassName)}>
        <LivePreview
          shot={p.shots.mobile}
          device="mobile"
          live={p.frameable}
          name={p.name}
          sizes="240px"
          className="static w-[38%] max-w-none"
          toggleClassName="absolute bottom-3 right-3"
        />
      </div>
    );
  } else {
    content = (
      <div className={cn(well, "well-art grid place-items-center p-5 sm:p-8", wellClassName)} aria-hidden>
        <div className="w-full max-w-[400px]">{media}</div>
      </div>
    );
  }

  return (
    <Tile className={className} i={i}>
      <div className="flex h-full flex-col p-2.5 sm:p-3">
        {content}
        <div className="flex flex-1 flex-col gap-5 px-3 pb-4 pt-6 sm:px-5 sm:pb-6 sm:pt-7">
          <Meta project={p} />
          <Heading project={p} />
          <p className="text-[15px] leading-relaxed text-ink-2">{p.summary}</p>
          <div className="mt-auto flex flex-col gap-5 pt-1">
            <Stack items={p.stack} />
            <Links project={p} />
          </div>
        </div>
      </div>
    </Tile>
  );
}

function Bubble({ children, me }: { children: ReactNode; me?: boolean }) {
  return (
    <p
      className={cn(
        "w-fit max-w-[92%] rounded-2xl px-3.5 py-2 text-[13.5px] leading-snug",
        me ? "ml-auto rounded-br-md bg-pill text-pill-ink" : "rounded-bl-md border border-line bg-elevated text-ink-2",
      )}
    >
      {children}
    </p>
  );
}

const visuals = {
  video: (
    <div className="space-y-2">
      <Bubble me>Trim the intro to 3 seconds</Bubble>
      <Bubble me>Add a fade between scenes 2 and 3</Bubble>
      <div className="space-y-1 pt-2">
        <div className="flex gap-1">
          {[18, 30, 22, 14, 26].map((w, n) => (
            <span key={n} className="h-6 rounded-md bg-surface-3" style={{ flex: w }} />
          ))}
        </div>
        <div className="flex gap-1 pr-[30%]">
          {[26, 12, 20].map((w, n) => (
            <span key={n} className="h-3 rounded bg-surface-2 ring-1 ring-line" style={{ flex: w }} />
          ))}
        </div>
      </div>
    </div>
  ),
  editor: (
    <ul className="mono space-y-1.5 text-[12px]">
      {["format_text", "move_layer", "insert_asset", "set_layout"].map((t) => (
        <li key={t} className="flex items-center justify-between rounded-lg border border-line bg-elevated px-3 py-2 text-ink-2">
          <span>{t}</span>
          <span className="text-ink-3">tool</span>
        </li>
      ))}
    </ul>
  ),
  executorch: (
    <div className="flex items-center justify-between gap-2 text-[12.5px]">
      {["Email", "Model on the phone", "SQLite"].map((s, n) => (
        <div key={s} className="flex flex-1 items-center gap-2">
          <span className="w-full rounded-xl border border-line bg-elevated px-2 py-3 text-center text-ink-2">{s}</span>
          {n < 2 && <ArrowRight size={14} className="shrink-0 text-ink-3" />}
        </div>
      ))}
    </div>
  ),
  inbox: (
    <div className="space-y-2">
      <Bubble me>How much did I spend on flights in 2024?</Bubble>
      <Bubble>I found the booking confirmations and added them up, with links to each email.</Bubble>
    </div>
  ),
  stockgpt: (
    <ol className="grid grid-cols-3 gap-2 text-center">
      {[
        ["Evening", "collect"],
        ["Night", "score"],
        ["Day", "trade"],
      ].map(([a, b], n) => (
        <li key={a} className="rounded-xl border border-line bg-elevated px-2 py-3">
          <span className="mono block text-[11px] text-ink-3">0{n + 1}</span>
          <span className="mt-1 block text-[13px] text-ink">{a}</span>
          <span className="block text-[12px] text-ink-3">{b}</span>
        </li>
      ))}
    </ol>
  ),
};

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="page">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow" data-reveal="fade">Selected work</p>
            <h2 id="work-title" className="display-md mt-5" data-reveal="rise">
              Products, tools and experiments.
            </h2>
          </div>
          <p className="lede md:col-span-5" data-reveal="fade">
            What I built at ngram, products I ship on my own, and open-source tools. Screenshots come from each live site,
            and where a site allows it, you can run it right here.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-12 md:gap-5">
          <ProjectTile slug="hellotag" media="phone" i={0} className="md:col-span-6" />
          <ProjectTile slug="ai-video-editor" media={visuals.video} i={1} className="md:col-span-6" />
          <ProjectTile slug="web-editor" media={visuals.editor} i={0} className="md:col-span-6" />
          <ProjectTile slug="jctsl" media="phone" i={1} className="md:col-span-6" />
          <Feature slug="threadboard" i={0} />
          <ProjectTile slug="executorch-mobile-kit" media={visuals.executorch} i={0} className="md:col-span-6" />
          <ProjectTile slug="craftmyresume" media="desktop" i={1} className="md:col-span-6" />
          <ProjectTile slug="inbox-ai" media={visuals.inbox} i={0} className="md:col-span-6 lg:col-span-4" />
          <ProjectTile slug="fieldatlas" media="desktop" i={1} className="md:col-span-6 lg:col-span-4" />
          <ProjectTile
            slug="stockgpt"
            media={visuals.stockgpt}
            i={2}
            className="md:col-span-12 lg:col-span-4"
            wellClassName="md:max-lg:aspect-[16/5]"
          />
        </div>
      </div>
    </section>
  );
}
