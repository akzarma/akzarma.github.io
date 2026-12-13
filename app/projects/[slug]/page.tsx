import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LivePreview } from "@/components/home/live-preview";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/site/icons";
import { JsonLd } from "@/components/site/json-ld";
import { imageSize } from "@/components/site/picture";
import { absoluteUrl, asset, profile } from "@/content/profile";
import { siteOgImage } from "@/lib/seo";
import { projectBySlug, projectsWithPages } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsWithPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  const title = `${p.name}: ${p.tagline}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: { type: "article", url: `/projects/${p.slug}/`, title: `${title} · ${profile.name}`, description: p.summary, images: [siteOgImage] },
    twitter: { title: `${title} · ${profile.name}`, description: p.summary, images: [siteOgImage.url] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p?.page) notFound();
  const page = p.page;
  // Phone-first projects lead with their screens; everything else goes in the gallery.
  const phones = p.shots?.desktop
    ? []
    : [...(p.shots?.mobile ? [{ device: "mobile" as const, shot: p.shots.mobile, caption: "" }] : []), ...(p.gallery ?? []).filter((g) => g.device === "mobile")];
  const gallery = (p.gallery ?? []).filter((g) => !phones.includes(g));
  const order = projectsWithPages;
  const next = order[(order.findIndex((x) => x.slug === p.slug) + 1) % order.length];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: p.name,
          headline: p.tagline,
          description: p.summary,
          author: { "@id": absoluteUrl("/#person") },
          url: absoluteUrl(`/projects/${p.slug}/`),
          keywords: p.stack.join(", "),
        }}
      />
      <header data-top-tint="orb-2" className="has-orbs relative isolate -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]">
        <div className="orbs" aria-hidden>
          <span className="orb" style={{ width: 480, height: 480, right: "-8%", top: "-24%", background: "var(--orb-2)" }} />
        </div>
        <div className="page pb-14 pt-10 md:pb-20 md:pt-16">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Work", path: "/#work" },
              { name: p.name, path: `/projects/${p.slug}/` },
            ]}
          />
          <div className={page.demo ? "mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_min(38%,420px)] lg:gap-14" : undefined}>
            <div className="min-w-0">
              <div className={page.demo ? "flex flex-wrap gap-2" : "mt-10 flex flex-wrap gap-2"}>
                {p.status && (
                  <span className="chip">
                    <span className="status-dot !size-1.5" />
                    {p.status}
                  </span>
                )}
                {p.context && <span className="chip">{p.context}</span>}
              </div>
              <h1 className="display-lg mt-6">
                <span className="hero-line" style={{ ["--l" as string]: 0 }}>
                  <span>{p.name}</span>
                </span>
              </h1>
              <p className="title hero-fade mt-5 text-ink-3" style={{ ["--d" as string]: "200ms" }}>
                {p.tagline}
              </p>
              <p className="lede hero-fade mt-8 max-w-[42rem]" style={{ ["--d" as string]: "320ms" }}>
                {p.summary}
              </p>
              <div className="hero-fade mt-10 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ ["--d" as string]: "440ms" }}>
                {p.links.map((l, i) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className={i === 0 ? "btn btn-primary" : "link-arrow"}>
                    {l.label}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
                {page.note && <p className="text-[14.5px] text-ink-3">{page.note}</p>}
              </div>
              <ul className="hero-fade mt-12 flex flex-wrap gap-1.5 border-t border-line pt-8" aria-label="Built with" style={{ ["--d" as string]: "540ms" }}>
                {p.stack.map((s) => (
                  <li key={s} className="mono rounded-md bg-surface-2 px-2.5 py-1.5 text-[12.5px] text-ink-2">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            {page.demo && (
              <figure id="demo" className="mx-auto w-full max-w-[420px] scroll-mt-[calc(var(--header-h)+20px)]">
                <video
                  aria-label={p.name + " demo"}
                  className="block h-auto w-full rounded-[24px] bg-black shadow-lg"
                  src={asset(page.demo.src)}
                  poster={asset(page.demo.poster)}
                  width={page.demo.width}
                  height={page.demo.height}
                  preload="none"
                  controls
                  playsInline
                >
                  <track kind="captions" src={asset(page.demo.captions)} srcLang="en" label="English" />
                </video>
                <figcaption className="mt-4 text-center text-[13.5px] leading-snug text-ink-3">{page.demo.caption}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </header>

      {p.shots?.desktop ? (
        <div className="page" data-reveal="fade">
          <LivePreview
            shot={p.shots.desktop}
            live={p.frameable}
            name={p.name}
            sizes="(min-width: 1320px) 1240px, 100vw"
            className={p.shots.desktop.frame === "screen" ? "mx-auto max-w-[1000px]" : undefined}
          />
        </div>
      ) : (
        phones.length > 0 && (
          <div className="page" data-reveal="fade">
            <div className="panel px-5 pb-10 pt-12 sm:px-10">
              <ul className="mx-auto grid max-w-[1040px] grid-cols-2 gap-5 sm:gap-8 md:grid-cols-4">
                {phones.map((item, i) => (
                  <li key={item.shot.src} className={i % 2 ? "md:translate-y-8" : undefined}>
                    <figure>
                      <LivePreview shot={item.shot} device="mobile" name={p.name} sizes="(min-width: 768px) 240px, 45vw" />
                      {item.caption && <figcaption className="mt-4 text-center text-[13.5px] leading-snug text-ink-3">{item.caption}</figcaption>}
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )
      )}

      <section aria-labelledby="overview-title" className="section">
        <div className="page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Overview</p>
            <h2 id="overview-title" className="display-sm mt-4">
              What it does
            </h2>
          </div>
          <div className="prose-body lg:col-span-8" data-reveal="fade">
            {page.overview.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section aria-labelledby="screens-title" className="section pt-0">
          <div className="page">
            <p className="eyebrow">Screens</p>
            <h2 id="screens-title" className="display-sm mt-4">
              Inside the product
            </h2>
            <ul className={`mt-10 grid gap-5 md:gap-6 ${gallery.length > 1 ? "md:grid-cols-2" : "max-w-[880px]"}`}>
              {gallery.map((item, i) => (
                <li key={item.shot.src} data-reveal="rise" style={{ ["--i" as string]: i % 2 }}>
                  <figure className="panel flex h-full flex-col gap-5 p-4 sm:p-6">
                    <div className="flex flex-1 items-center justify-center">
                      <LivePreview
                        shot={item.shot}
                        device={item.device}
                        name={p.name}
                        natural
                        sizes="(min-width: 768px) 600px, 100vw"
                        className={item.shot.frame === "screen" && (imageSize(item.shot.src)?.height ?? 0) > (imageSize(item.shot.src)?.width ?? 1) ? "w-full max-w-[340px]" : "w-full"}
                      />
                    </div>
                    <figcaption className="text-[14px] leading-relaxed text-ink-2">{item.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {page.flow && (
        <section aria-labelledby="flow-title" className="section pt-0">
          <div className="page">
            <p className="eyebrow">How it works</p>
            <h2 id="flow-title" className="display-sm mt-4">
              {page.flow.title}
            </h2>
            <ol className={`mt-10 grid gap-4 md:gap-5 ${page.flow.steps.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {page.flow.steps.map((step, i) => (
                <li key={step.title} className="card p-6" data-reveal="rise" style={{ ["--i" as string]: i }}>
                  <p className="mono text-[13px] text-ink-3">0{i + 1}</p>
                  <h3 className="title mt-5">{step.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section aria-labelledby="features-title" className="section pt-0">
        <div className="page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Features</p>
            <h2 id="features-title" className="display-sm mt-4">
              What is in it
            </h2>
          </div>
          <ul className="prose-body lg:col-span-8" data-reveal="fade">
            {page.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="hard-title" className="section pt-0">
        <div className="page">
          <p className="eyebrow">The hard parts</p>
          <h2 id="hard-title" className="display-sm mt-4">
            Problems worth solving
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {page.hard.map((h, i) => (
              <div key={h.title} className="panel p-6 sm:p-8" data-reveal="rise" style={{ ["--i" as string]: i }}>
                <h3 className="title">{h.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav aria-label="More work" className="page pb-24 pt-2">
        <div className="flex flex-col justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
          <Link href="/#work" className="link-arrow">
            <ArrowLeft size={15} />
            All work
          </Link>
          <Link href={`/projects/${next.slug}/`} className="group text-right">
            <span className="eyebrow">Next project</span>
            <span className="title mt-2 flex items-center justify-end gap-2">
              {next.name}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
