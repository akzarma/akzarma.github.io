import Link from "next/link";

import { EditionSwitcher } from "@/components/fx/edition-switcher";
import { ArrowRight, ArrowUpRight } from "@/components/site/icons";
import { Picture } from "@/components/site/picture";

const points = [
  { k: "One codebase", v: "Drupal 11, two editions chosen at setup" },
  { k: "Isolated", v: "Each organisation gets its own deployment, database and keys" },
  { k: "Two languages each", v: "English and French publishing; Hindi screens for technicians" },
];

function Shot({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <Picture src={src} alt={alt} sizes="(min-width: 1024px) 760px, 100vw" className="block h-auto w-full" />
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}

export function FieldAtlasFeature() {
  return (
    <section id="fieldatlas" aria-labelledby="fieldatlas-title" className="page pt-6">
      <div className="panel relative overflow-hidden px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col lg:col-span-4" data-reveal="rise">
            <p className="eyebrow">Featured case study</p>
            <h2 id="fieldatlas-title" className="display-lg mt-5">
              FieldAtlas
            </h2>
            <p className="lede mt-6">
              A product for organisations whose work happens in the field. Teams capture evidence, a second person checks it,
              and the right audience gets it: a citable public page, or a signed handover pack.
            </p>
            <dl className="mt-8 space-y-5 border-t border-line pt-7">
              {points.map((p) => (
                <div key={p.k} className="grid grid-cols-[8.5rem_1fr] gap-4 text-[14.5px]">
                  <dt className="text-ink">{p.k}</dt>
                  <dd className="text-ink-2">{p.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-auto lg:pt-10">
              <Link href="/projects/fieldatlas/" className="btn btn-primary">
                Read the case study
                <ArrowRight size={16} />
              </Link>
              <a href="https://fieldatlas-app.vercel.app" className="link-arrow" target="_blank" rel="noopener">
                Product site
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8" data-reveal="fade">
            <div className="rounded-[22px] border border-line bg-elevated p-2 shadow-[var(--frame-shadow)]">
              <EditionSwitcher
                first={{
                  id: "research",
                  label: "Research edition",
                  content: (
                    <Shot
                      src="/images/shots/fieldatlas/product-research-home"
                      alt="The public home page of a demo research institute built with FieldAtlas Research, with English and French language options, a search box and audience shortcuts."
                      caption="Research edition: a research institute’s public site."
                    />
                  ),
                }}
                second={{
                  id: "field",
                  label: "Field edition",
                  content: (
                    <Shot
                      src="/images/shots/fieldatlas/product-field-dashboard"
                      alt="The FieldAtlas Field dashboard of a demo solar contractor: counts of upcoming, overdue, awaiting-review and delivered jobs, with lists of jobs awaiting review and overdue jobs."
                      caption="Field edition: a contractor’s operations dashboard."
                    />
                  ),
                }}
              />
            </div>
            <p className="mt-4 text-center text-[13px] text-ink-3">
              Product screenshots from FieldAtlas’s live site, with fictional demo data. Switch editions to compare.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
