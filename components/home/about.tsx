import { LazyParallelAgents as ParallelAgents } from "@/components/fx/lazy-agents";
import { PhotoStack } from "@/components/home/photo-stack";
import { ArrowUpRight, socialIcon } from "@/components/site/icons";
import { Picture } from "@/components/site/picture";
import { profile } from "@/content/profile";

const nf = new Intl.NumberFormat("en-GB");

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="page">
        <p className="eyebrow" data-reveal="fade">About</p>
        <h2 id="about-title" className="display-md mt-5 max-w-[20ch]" data-reveal="rise">
          An engineer who likes the whole problem.
        </h2>

        <div className="mt-14 grid gap-4 md:grid-cols-6 md:gap-5 lg:grid-cols-12">
          <figure className="card flex flex-col overflow-hidden md:col-span-3 md:row-span-2 lg:col-span-4" data-reveal="rise">
            <div className="aspect-square overflow-hidden bg-surface" data-reveal="wipe">
              <Picture
                src="/images/photos/profile"
                alt="Akshay Kumar Sharma in sunglasses, taking a selfie on a chairlift above a green hillside."
                sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
                priority={false}
                className="size-full object-cover"
              />
            </div>
            <figcaption className="flex flex-1 flex-col gap-2 p-6 sm:p-7">
              <p className="title">{profile.name}</p>
              <p className="text-[14.5px] leading-relaxed text-ink-3">
                {profile.role}. Founding engineer at ngram. Writing code since {profile.codingSince}.
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                {profile.socials.map((s) => {
                  const Icon = socialIcon[s.label as keyof typeof socialIcon];
                  return (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="me noopener" className="btn btn-secondary btn-sm" aria-label={`${s.label}: ${s.handle}`}>
                        <Icon size={14} />
                        {s.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </figcaption>
          </figure>

          <div className="panel flex flex-col gap-5 p-6 sm:p-8 md:col-span-3 lg:col-span-8" data-reveal="rise">
            <p className="lede text-ink">
              I take products from a blank repository to something people rely on: the interface, the backend, the deploy
              pipeline and the boring parts that keep it running.
            </p>
            <p className="text-[15.5px] leading-relaxed text-ink-2">
              I started writing code in {profile.codingSince}, worked on product teams at Deqode and Blueshift in Pune, and joined
              ngram in Bangalore as a founding engineer in 2025. These days I build with AI agents running in parallel, and I write skills
              and tools that make them more useful, like a search plugin for Claude Code and a debugging command that reads
              production logs for you.
            </p>
            <blockquote className="mt-auto border-l-2 border-ink pl-4">
              <p className="title">“{profile.quote}”</p>
            </blockquote>
          </div>

          <div className="card flex flex-col gap-6 p-6 sm:p-8 md:col-span-3 lg:col-span-5" data-reveal="rise" style={{ ["--i" as string]: 1 }}>
            <div>
              <h3 className="title">Agents in parallel</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                One agent per task, all running at once, while I review and steer. Threadboard, my Mac app, keeps track of
                their sessions.
              </p>
            </div>
            <ParallelAgents />
            <a href="https://www.linkedin.com/posts/activity-7375431512470650880-rzto" target="_blank" rel="noopener" className="link-arrow text-[14.5px]">
              How I work with agents
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="card flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-3 lg:col-span-3" data-reveal="rise" style={{ ["--i" as string]: 2 }}>
            <h3 className="title">Lines written since {profile.codingSince}</h3>
            <dl className="space-y-4">
              <div>
                <dt className="text-[13.5px] text-ink-3">At work</dt>
                <dd className="font-display text-[2rem] font-light leading-none tracking-[-0.04em] text-ink tabular-nums">{nf.format(profile.lines.work)}</dd>
              </div>
              <div>
                <dt className="text-[13.5px] text-ink-3">On my own</dt>
                <dd className="font-display text-[2rem] font-light leading-none tracking-[-0.04em] text-ink tabular-nums">{nf.format(profile.lines.personal)}</dd>
              </div>
            </dl>
            <p className="text-[12.5px] text-ink-3">Counted in {profile.lines.asOf}.</p>
          </div>

          <div className="card overflow-hidden p-6 sm:p-8 md:col-span-6 lg:col-span-12" data-reveal="rise" style={{ ["--i" as string]: 3 }}>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="title">Off the clock</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                  Skydiving over Las Vegas, the Grand Canyon, Yosemite, Sikkim and a fair amount of Rajasthan dust.
                </p>
              </div>
              <div className="lg:col-span-8">
                <PhotoStack />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
