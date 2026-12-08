import Link from "next/link";

import { Orb } from "@/components/fx/thinking-orb";
import { ProjectJump } from "@/components/home/project-jump";
import { XrayPhone, type XrayPart } from "@/components/home/xray-phone";
import { ArrowRight, Mail } from "@/components/site/icons";
import { Magnetic } from "@/components/site/magnetic";
import { imageTop } from "@/components/site/picture";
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

/**
 * The projects on the phone's screen, one after another, starting with ngram.
 * Where the projects list has no phone capture, the hero has its own.
 */
const screens = [
  { slug: "ngram-iphone" },
  { slug: "hellotag" },
  { slug: "fieldatlas", shot: { src: "/images/shots/fieldatlas/mobile", alt: "The FieldAtlas website on a phone: “Evidence management for research and field teams”." } },
  { slug: "langfree", shot: { src: "/images/shots/langfree/mobile", alt: "The LangFree website on a phone: “Meetings without the language gap”." } },
  { slug: "rivayat-art", shot: { src: "/images/shots/rivayat-art/mobile", alt: "The Rivayat.art store on a phone, showing blue pottery, marble and terracotta pieces." } },
].map(({ slug, shot }) => {
  const p = project(slug);
  const used: { src: string; alt: string; statusBar?: boolean } | undefined = shot ?? p.shots?.mobile;
  if (!used) throw new Error(`No phone screenshot for ${slug}`);
  return { slug, name: p.name, src: used.src, alt: used.alt, top: imageTop(used.src) ?? "#ffffff", statusBar: !!used.statusBar };
});

/** Loose parts on the bench around the phone, placed as shares of the stage. */
const parts: XrayPart[] = [
  { src: "/images/art/part-screwdriver", className: "left-[1%] bottom-[3%] w-[25%]", depth: 16, rotate: -8, seconds: 9 },
  { src: "/images/art/part-chip", className: "right-[5%] top-[7%] w-[17%]", depth: 22, rotate: 12, seconds: 11 },
  { src: "/images/art/part-board", className: "left-[4%] top-[14%] w-[19%]", depth: 12, rotate: -10, seconds: 12 },
  { src: "/images/art/part-screws", className: "right-[9%] bottom-[9%] w-[14%]", depth: 26, rotate: 14, seconds: 8 },
  { src: "/images/art/part-pick", className: "right-[1%] top-[44%] w-[12%]", depth: 9, rotate: 20, seconds: 10 },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" data-top-tint="orb-1" className="has-orbs relative isolate -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]">
      <div className="orbs" aria-hidden>
        <span className="orb" style={{ width: 520, height: 520, right: "-8%", top: "-18%", background: "var(--orb-1)", ["--orb-dx" as string]: "-60px", ["--orb-dy" as string]: "40px" }} />
        <span className="orb" style={{ width: 420, height: 420, right: "22%", top: "38%", background: "var(--orb-2)", ["--orb-duration" as string]: "32s" }} />
        <span className="orb" style={{ width: 380, height: 380, left: "-10%", bottom: "-24%", background: "var(--orb-3)", ["--orb-dx" as string]: "70px", ["--orb-duration" as string]: "29s" }} />
      </div>

      {/* From 1024px the hero fills the first screen; from 1280px the phone sits beside the headline. */}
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

        <div className="hero-fade xl:col-span-5" style={{ ["--d" as string]: "700ms" }}>
          <XrayPhone screens={screens} parts={parts} caption={about.lookInside} />
        </div>
      </div>
    </section>
  );
}
