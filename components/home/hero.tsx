import Link from "next/link";

import { Orb } from "@/components/fx/thinking-orb";
import { ProjectJump } from "@/components/home/project-jump";
import { ArrowRight, Mail } from "@/components/site/icons";
import { Magnetic } from "@/components/site/magnetic";
import { about } from "@/content/about";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { writing } from "@/content/writing";

const latest = writing[0];

function project(slug: string) {
  const found = projects.find((p) => p.slug === slug);
  if (!found) throw new Error(`Hero names an unknown project: ${slug}`);
  return found;
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" data-top-tint="orb-1" className="has-orbs relative isolate -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]">
      <div className="orbs" aria-hidden>
        <span className="orb" style={{ width: 520, height: 520, right: "-8%", top: "-18%", background: "var(--orb-1)", ["--orb-dx" as string]: "-60px", ["--orb-dy" as string]: "40px" }} />
        <span className="orb" style={{ width: 420, height: 420, right: "22%", top: "38%", background: "var(--orb-2)", ["--orb-duration" as string]: "32s" }} />
        {/* On phones the hero is short, so this one sits lower to stay clear of the intro's links. */}
        <span className="orb max-sm:translate-y-1/2" style={{ width: 380, height: 380, left: "-10%", bottom: "-24%", background: "var(--orb-3)", ["--orb-dx" as string]: "70px", ["--orb-duration" as string]: "29s" }} />
      </div>

      {/* From 1024px the hero fills the first screen. The right side is left open. */}
      <div className="page grid gap-x-10 gap-y-14 pb-20 pt-12 md:pb-24 md:pt-16 lg:min-h-[calc(100svh-var(--header-h))] lg:content-center lg:pb-[8svh] lg:pt-[4svh] xl:grid-cols-12 xl:items-center">
        <div className="xl:col-span-7">
          <Link
            href={latest.href}
            className="hero-fade group inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-[color-mix(in_oklab,var(--elevated)_70%,transparent)] py-1.5 pl-2 pr-3.5 text-[13.5px] text-ink-2 backdrop-blur transition-colors hover:border-line-strong hover:text-ink"
            style={{ ["--d" as string]: "0ms" }}
          >
            <Orb state="working" size={20} />
            <span className="min-w-0">
              <span className="max-sm:sr-only">New post: </span>
              <span className="text-ink">{latest.title}</span>
            </span>
            <ArrowRight size={14} className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>

          <h1 id="hero-title" className="display-xl hero-title mt-7">
            <span className="hero-line" style={{ ["--l" as string]: 0 }}>
              <span>I build products</span>
            </span>
            <span className="hero-line" style={{ ["--l" as string]: 1 }}>
              <span>end to end.</span>
            </span>
          </h1>

          <p className="lede hero-fade mt-7 max-w-[35rem]" style={{ ["--d" as string]: "420ms" }}>
            {about.intro.map((part, i) => {
              if (typeof part === "string") return part;
              const shot = project(part.slug).shots?.desktop;
              return (
                <ProjectJump key={i} slug={part.slug} preview={shot && { src: shot.src, alt: shot.alt }}>
                  {part.text}
                </ProjectJump>
              );
            })}
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "560ms" }}>
            <Magnetic>
              <Link href="/#work" className="btn btn-primary">
                See my work
                <ArrowRight size={16} />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/#about" className="btn btn-secondary">
                About me
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="btn btn-secondary">
                <Mail size={16} />
                Email me
              </a>
            </Magnetic>
          </div>
        </div>

      </div>
    </section>
  );
}
