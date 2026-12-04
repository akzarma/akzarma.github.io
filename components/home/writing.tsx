import Link from "next/link";

import { LazyNightShift } from "@/components/fx/lazy-night-shift";
import { ArrowRight, ArrowUpRight } from "@/components/site/icons";
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/ui/terminal";
import { overnightAgents } from "@/content/posts/overnight-agents";
import { writing } from "@/content/writing";

/** The newest post, as a dark "night shift" feature card across the full width. */
function OvernightFeature() {
  const post = writing.find((p) => p.slug === "i-sleep-my-agents-keep-working")!;
  return (
    <article
      className="lift relative overflow-hidden rounded-[28px] bg-[#0b0e1f] text-white shadow-[var(--shadow-2)] lg:col-span-12"
      data-reveal="rise"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(70% 80% at 0% 0%, rgb(91 61 245 / 0.28), transparent 60%)" }}
      />
      <div className="relative grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="mono text-[12.5px] text-white/70">
            {post.date} <span aria-hidden>/</span> {post.where}
          </p>
          <h3 className="display-sm mt-4 !text-white">
            <Link href={post.href} className="after:absolute after:inset-0 focus-visible:outline-white">
              {post.title}
            </Link>
          </h3>
          <p className="mt-4 text-[16px] leading-relaxed text-white/80">{post.summary}</p>
          <p className="mt-4 text-[14.5px] leading-relaxed text-white/70">
            A Slack watcher, Codex on a server and a skill file for debugging: by morning, a diagnosis to check or a pull
            request to review.
          </p>
          <span className="link-arrow mt-7 !text-white">
            Read the post
            <ArrowRight size={15} />
          </span>
        </div>
        <div className="lg:col-span-7">
          <LazyNightShift steps={overnightAgents.workflow.steps} caption={overnightAgents.workflow.caption} />
        </div>
      </div>
    </article>
  );
}

export function Writing() {
  const featured = writing.find((p) => p.slug === "claude-find-conversation")!;
  const rest = writing.filter((p) => !p.slug || (p.slug !== featured.slug && p.slug !== "i-sleep-my-agents-keep-working"));
  return (
    <section id="writing" aria-labelledby="writing-title" className="section">
      <div className="page">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow" data-reveal="fade">Writing</p>
            <h2 id="writing-title" className="display-md mt-5" data-reveal="rise">
              Notes from building with agents.
            </h2>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <OvernightFeature />
          <article className="panel lift relative flex flex-col gap-8 p-6 sm:p-10 lg:col-span-7" data-reveal="rise">
            <div aria-hidden className="pointer-events-none">
              <Terminal className="min-h-[13.5rem] max-w-none bg-elevated text-ink shadow-[var(--shadow-2)]">
                <TypingAnimation duration={22} className="text-ink-2">{"> /plugin marketplace add akzarma/claude-find-conversation"}</TypingAnimation>
                <TypingAnimation duration={22} className="text-ink-2">{"> /plugin install find-conversation@akzarma-tools"}</TypingAnimation>
                <TypingAnimation duration={40} className="text-ink">{"> /find-conversation deployment vercel"}</TypingAnimation>
                <AnimatedSpan className="text-ink-3">Top 10 sessions, ranked by matches, each with:</AnimatedSpan>
                <AnimatedSpan className="text-ink">{"  claude --resume <session>"}</AnimatedSpan>
              </Terminal>
            </div>
            <p className="sr-only">
              Illustration: installing the plugin from the Claude Code marketplace, then searching past sessions for “deployment vercel”. It
              returns the top ten sessions by match count, each with a command to resume it.
            </p>
            <div className="mt-auto">
              <p className="mono text-[12.5px] text-ink-3">
                {featured.date} <span aria-hidden>/</span> {featured.where}
              </p>
              <h3 className="display-sm mt-3">
                <Link href={featured.href} className="after:absolute after:inset-0">
                  {featured.title}
                </Link>
              </h3>
              <p className="mt-3 max-w-[38rem] text-[15.5px] leading-relaxed text-ink-2">{featured.summary}</p>
              <span className="link-arrow mt-5">
                Read the post
                <ArrowRight size={15} />
              </span>
            </div>
          </article>

          <div className="flex flex-col gap-5 lg:col-span-5">
            {rest.map((post, i) => {
              const external = post.external;
              const Arrow = external ? ArrowUpRight : ArrowRight;
              const body = (
                <>
                  <p className="mono text-[12.5px] text-ink-3">
                    {post.date} <span aria-hidden>/</span> {post.where}
                  </p>
                  <h3 className="title mt-3">{post.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{post.summary}</p>
                  <span className="link-arrow mt-5 text-[14.5px]">
                    {external ? "Read on LinkedIn" : "Read the post"}
                    <Arrow size={15} />
                  </span>
                </>
              );
              return (
                <article key={post.href} className="card lift relative flex flex-1 flex-col p-6 sm:p-8" data-reveal="rise" style={{ ["--i" as string]: i + 1 }}>
                  {external ? (
                    <a href={post.href} target="_blank" rel="noopener" className="flex flex-1 flex-col justify-end">
                      {body}
                    </a>
                  ) : (
                    <Link href={post.href} className="flex flex-1 flex-col justify-end">
                      {body}
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
