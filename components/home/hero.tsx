import Link from "next/link";

import { Orb } from "@/components/fx/thinking-orb";
import { ProjectJump } from "@/components/home/project-jump";
import { ArrowRight, Mail } from "@/components/site/icons";
import { Magnetic } from "@/components/site/magnetic";
import { about } from "@/content/about";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { writing } from "@/content/writing";
import { countInWords } from "@/lib/utils";

const latest = writing[0];

/** The project index beside the headline, with names from the projects list. */
const groups = about.highlights.map((group) => ({
  label: group.label,
  items: group.items.map((item) => {
    const project = projects.find((p) => p.slug === item.slug);
    if (!project) throw new Error(`Hero highlight without a project: ${item.slug}`);
    return { ...item, name: project.name };
  }),
}));
const more = projects.length - groups.reduce((n, g) => n + g.items.length, 0);

export function Hero() {
  return (
    <section aria-labelledby="hero-title" data-top-tint="orb-1" className="has-orbs relative isolate -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]">
      <div className="orbs" aria-hidden>
        <span className="orb" style={{ width: 520, height: 520, right: "-8%", top: "-18%", background: "var(--orb-1)", ["--orb-dx" as string]: "-60px", ["--orb-dy" as string]: "40px" }} />
        <span className="orb" style={{ width: 420, height: 420, right: "22%", top: "38%", background: "var(--orb-2)", ["--orb-duration" as string]: "32s" }} />
        <span className="orb" style={{ width: 380, height: 380, left: "-10%", bottom: "-24%", background: "var(--orb-3)", ["--orb-dx" as string]: "70px", ["--orb-duration" as string]: "29s" }} />
      </div>

      {/* From 1024px the hero fills the first screen; from 1280px the project index sits beside the headline. */}
      <div className="page grid gap-x-10 pb-20 pt-12 md:pb-24 md:pt-16 lg:min-h-[calc(100svh-var(--header-h))] lg:content-center lg:pb-[9svh] lg:pt-[5svh] xl:grid-cols-12 xl:items-end">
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

          <p className="lede hero-fade mt-7 max-w-[33rem]" style={{ ["--d" as string]: "420ms" }}>
            {about.intro}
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

        {/* Each name jumps to its card in Work. Below 1280px the index follows the buttons. */}
        <nav aria-label="Projects" className="hero-fade mt-14 max-w-[36rem] xl:col-span-5 xl:mt-0 xl:max-w-none" style={{ ["--d" as string]: "700ms" }}>
          <div className="rounded-[28px] border border-line bg-[color-mix(in_oklab,var(--elevated)_72%,transparent)] p-2 shadow-[var(--shadow-2)] backdrop-blur-xl">
            {groups.map((group) => (
              <div key={group.label}>
                <p className="px-4 pb-1 pt-4 text-[13.5px] text-ink-3">{group.label}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.slug}>
                      <ProjectJump
                        slug={item.slug}
                        className="group block rounded-[20px] px-4 py-2.5 transition-colors hover:bg-[color-mix(in_oklab,var(--surface)_85%,transparent)]"
                      >
                        <span className="block text-[15.5px] font-medium leading-snug text-link">{item.name}</span>
                        {item.line && <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-3">{item.line}</span>}
                      </ProjectJump>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link
              href="/#work"
              className="group mx-2 mt-2 flex items-center justify-between border-t border-line px-2 pb-2.5 pt-3.5 text-[14px] text-ink-2 transition-colors hover:text-ink"
            >
              {countInWords(more, true)} more projects
              <ArrowRight size={16} className="rotate-90 transition-[translate] duration-300 group-hover:translate-y-0.5" />
            </Link>
          </div>
        </nav>
      </div>
    </section>
  );
}
