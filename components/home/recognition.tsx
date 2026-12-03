import { ArrowUpRight } from "@/components/site/icons";
import { Picture } from "@/components/site/picture";
import { awards } from "@/content/writing";
import { cn } from "@/lib/utils";

export function Recognition() {
  return (
    <section id="recognition" aria-labelledby="recognition-title" className="section pt-0">
      <div className="page">
        <div className="border-t border-line pt-14 md:pt-20">
          <p className="eyebrow" data-reveal="fade">Recognition</p>
          <h2 id="recognition-title" className="display-md mt-5 max-w-[18ch]" data-reveal="rise">
            October 2025, two stages in San Francisco.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {awards.map((a, i) => (
            <article
              key={a.id}
              className={cn("group flex flex-col overflow-hidden rounded-[24px] border border-line bg-elevated", i === 0 ? "lg:col-span-7" : "lg:col-span-5")}
              data-reveal="rise"
              style={{ ["--i" as string]: i }}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface" data-reveal="wipe">
                <Picture
                  src={a.photo.src}
                  alt={a.photo.alt}
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="mono text-[12.5px] text-ink-3">{a.date}</p>
                  <p className="text-[13px] text-ink-3">{a.place}</p>
                </div>
                <h3 className="display-sm">{a.result}</h3>
                <p className="text-[15px] text-ink">{a.event}</p>
                <p className="text-[15px] leading-relaxed text-ink-2">{a.detail}</p>
                <a href={a.href} target="_blank" rel="noopener" className="link-arrow mt-auto pt-2">
                  Read the post on LinkedIn
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
