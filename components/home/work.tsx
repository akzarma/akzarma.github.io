import Link from "next/link";
import type { ReactNode } from "react";

import { LivePreview } from "@/components/home/live-preview";
import { ArrowRight, ArrowUpRight, Lock } from "@/components/site/icons";
import { MagicCard } from "@/components/ui/magic-card";
import { projectBySlug, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

function get(slug: string) {
  const p = projectBySlug(slug);
  if (!p) throw new Error(`Unknown project ${slug}`);
  return p;
}

function Meta({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.status && (
        <span className="chip">
          {project.status === "Private repository" || project.status === "Company project" ? <Lock size={12} /> : <span className="status-dot !size-1.5" />}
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

function Heading({ project, as: As = "h3" }: { project: Project; as?: "h3" }) {
  return (
    <div>
      <As className="display-sm">{project.name}</As>
      <p className="mt-2 text-[15px] text-ink-3">{project.tagline}</p>
    </div>
  );
}

/** A large tile with a desktop preview. */
function Feature({ slug, i, reverse }: { slug: string; i: number; reverse?: boolean }) {
  const p = get(slug);
  return (
    <Tile className="md:col-span-12" i={i}>
      <div className={cn("grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10", reverse && "lg:[&>*:first-child]:order-2")}>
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

/** A tile with a phone preview. */
function PhoneTile({ slug, i, className }: { slug: string; i: number; className?: string }) {
  const p = get(slug);
  return (
    <Tile className={className} i={i}>
      <div className="flex h-full flex-col gap-6 p-5 sm:p-8">
        <Meta project={p} />
        <Heading project={p} />
        <p className="text-[15.5px] leading-relaxed text-ink-2">{p.summary}</p>
        {p.shots?.mobile && (
          <div className="mt-auto rounded-[20px] bg-surface px-6 pb-6 pt-8">
            <LivePreview shot={p.shots.mobile} device="mobile" live={p.frameable} name={p.name} sizes="260px" />
          </div>
        )}
        <Stack items={p.stack} />
        <Links project={p} />
      </div>
    </Tile>
  );
}

/** A compact tile without a screenshot; `visual` illustrates what it does. */
function TextTile({ slug, i, visual, className }: { slug: string; i: number; visual: ReactNode; className?: string }) {
  const p = get(slug);
  return (
    <Tile className={className} i={i}>
      <div className="flex h-full flex-col gap-5 p-5 sm:p-8">
        <Meta project={p} />
        <div className="rounded-2xl bg-surface p-4" aria-hidden>
          {visual}
        </div>
        <Heading project={p} />
        <p className="text-[15px] leading-relaxed text-ink-2">{p.summary}</p>
        <div className="mt-auto flex flex-col gap-5 pt-1">
          <Stack items={p.stack} />
          <Links project={p} />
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
  inbox: (
    <div className="space-y-2">
      <Bubble me>How much did I spend on flights in 2024?</Bubble>
      <Bubble>I found the booking confirmations and added them up, with links to each email.</Bubble>
    </div>
  ),
  executorch: (
    <div className="flex items-center justify-between gap-3 text-[12.5px]">
      {["Email", "Model on the phone", "SQLite"].map((s, n) => (
        <div key={s} className="flex flex-1 items-center gap-2">
          <span className="w-full rounded-xl border border-line bg-elevated px-2 py-2.5 text-center text-ink-2">{s}</span>
          {n < 2 && <ArrowRight size={14} className="shrink-0 text-ink-3" />}
        </div>
      ))}
    </div>
  ),
  video: (
    <div className="space-y-2">
      <Bubble me>Trim the intro to 3 seconds</Bubble>
      <Bubble me>Add a fade between scenes 2 and 3</Bubble>
      <div className="flex gap-1 pt-1">
        {[18, 30, 22, 14, 26].map((w, n) => (
          <span key={n} className="h-6 rounded-md bg-surface-3" style={{ flex: w }} />
        ))}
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
            Shipped products, open-source tools and private experiments. Screenshots come from each live site, and where a
            site allows it, you can run it right here.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-12 md:gap-5">
          <Feature slug="threadboard" i={0} />
          <PhoneTile slug="jctsl" i={1} className="md:col-span-6" />
          <PhoneTile slug="hellotag" i={2} className="md:col-span-6" />
          <Tile className="md:col-span-12 lg:col-span-7" i={3}>
            <CraftTile />
          </Tile>
          <TextTile slug="inbox-ai" i={4} visual={visuals.inbox} className="md:col-span-12 lg:col-span-5" />
          <TextTile slug="stockgpt" i={5} visual={visuals.stockgpt} className="md:col-span-6" />
          <TextTile slug="executorch-mobile-kit" i={6} visual={visuals.executorch} className="md:col-span-6" />
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6" data-reveal="fade">
          <h3 className="title">At ngram</h3>
          <p className="text-[14.5px] text-ink-3">Company projects, so no public links.</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-5">
          <TextTile slug="ai-video-editor" i={0} visual={visuals.video} />
          <TextTile slug="web-editor" i={1} visual={visuals.editor} />
        </div>
      </div>
    </section>
  );
}

function CraftTile() {
  const p = get("craftmyresume");
  return (
    <div className="flex h-full flex-col gap-6 p-5 sm:p-8">
      <Meta project={p} />
      <Heading project={p} />
      <p className="text-[15.5px] leading-relaxed text-ink-2">{p.summary}</p>
      {p.shots?.desktop && <LivePreview shot={p.shots.desktop} live={p.frameable} name={p.name} sizes="(min-width: 1024px) 640px, 100vw" className="mt-auto" />}
      <Stack items={p.stack} />
      <Links project={p} />
    </div>
  );
}
